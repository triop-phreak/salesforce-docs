---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9747c42d85d739f37c7dea8c2d8acc0c35c962e94a8fae675005c357966c8f1a
title: Billing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_billing.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_billing.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb3a865c49cc3b430e5b51af50aabe7e0be147001e7388897263a3a621bf6d36
description: Billing brings together every aspect of your revenue operations, keeping transactions accurate and up to date while handling cancellations, amendments, billing frequency changes, and milestone-based adjustments automatically. Stream invoices faster with invoice batch runs, and shift daily and weekly invoice schedules automatically to the next working day when they fall on a holiday or weekend. Payments consolidate across invoices and refunds process automatically, while additional payment methods together with one-click payment options elevate the entire payment experience. Pass level 2 and level 3 data to your payment gateways. Automate the end-to-end dunning lifecycle, from early reminders to manual escalation, while a 360° account view helps track balances. Speed up billing inquiry and dispute resolution with clearer visibility and guided case creation, and manage billing arrangements efficiently. Enhancements to Create Standalone Billing Schedules API simplify amendments, renewals, cancellations, and mid-subscription billing frequency changes.
products:
  - Cross Cloud
release: "262"
---
# Billing

Billing brings together every aspect of your revenue operations, keeping transactions accurate and up to date while handling cancellations, amendments, billing frequency changes, and milestone-based adjustments automatically. Stream invoices faster with invoice batch runs, and shift daily and weekly invoice schedules automatically to the next working day when they fall on a holiday or weekend. Payments consolidate across invoices and refunds process automatically, while additional payment methods together with one-click payment options elevate the entire payment experience. Pass level 2 and level 3 data to your payment gateways. Automate the end-to-end dunning lifecycle, from early reminders to manual escalation, while a 360° account view helps track balances. Speed up billing inquiry and dispute resolution with clearer visibility and guided case creation, and manage billing arrangements efficiently. Enhancements to Create Standalone Billing Schedules API simplify amendments, renewals, cancellations, and mid-subscription billing frequency changes.

- **[Customer 360](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_customer360.htm&release=262.0.0&type=5)**  
    View all billing activity in one place, track open balances in real time, and take action. Navigate complex billing arrangements with new related lists on Account and Invoice records. Accelerate dispute resolution with assisted case creation and real-time tracking via the Billing Operations Console.
- **[Billing Schedules and Billing Milestones](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_bsg_bs_milestone.htm&release=262.0.0&type=5)**  
    Maintain accurate billing for cancellations on future-dated assets, and for amendments on milestone-billing products and assets. Update billing cycle of new sale order or quote from higher to lower billing frequency.
- **[Invoice Management](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_invoices.htm&release=262.0.0&type=5)**  
    Prioritize invoices at risk of late payment and focus collection efforts effectively. Speed up your billing cycle with real-time invoice generation and simplified batch monitoring. Schedule invoice runs to start on working days by skipping holidays or weekends.
- **[Payments and Refunds](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_payments_refunds.htm&release=262.0.0&type=5)**  
    Get consolidated invoicing for multiple invoices, and issue refunds automatically for cancellations or negative amendments. Pass Level 2 and 3 data to payment gateways through Apex adapters. Generate one-click payment links against your invoices to give your buyers a seamless payment experience.
- **[Collections](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_collections.htm&release=262.0.0&type=5)**  
    Run automated dunning workflows via Dynamic Revenue Orchestrator to streamline payment reminders.
- **[Simplified Payloads for Create Standalone Billing Schedules API](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_api_updates.htm&release=262.0.0&type=5)**  
    Your developers can now use the enhanced Create Standalone Billing Schedules API to pass minimal, intent-based requests for these operations—amendments to billing frequency, end date, field, price, and quantity, renewals, and cancellations. If you don't pass the data for required Billing fields such as unit price and total price in case of amendments, Billing can now automatically compute these details based on historical transaction context or billing schedule group ID.
- **[New and Changed Objects for Billing](https://help.salesforce.com/s/articleView?id=release-notes.rn_new_changed_billing_objects.htm&release=262.0.0&type=5)**  
    Store and access more data with these new Billing objects and changes to existing Billing objects.
- **[Changed Connect REST API in Billing](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_changed_connect_rest_apis.htm&release=262.0.0&type=5)**  
    The Create Standalone Billing Schedules API now supports simplified data exchange. Whether you are performing a price amendment or renewal, you can send high-level request details while the system manages the granular billing adjustments. You can also change billing frequencies mid-subscription, including shifts from annual to monthly terms, directly at the billing schedule group level. This enhancement handles complex proration and calculates the correct billing period amounts when pricing and billing frequencies differ.
- **[Changed Metadata Types in Billing](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_changed_metadata_types.htm&release=262.0.0&type=5)**  
    Reconcile any remaining balances to reflect the latest transaction state, especially when your customers change or cancel an order.
- **[New and Changed Invocable Actions in Billing](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_new_changed_invocable_actions.htm&release=262.0.0&type=5)**  
    Provide more detailed account statements by including custom fields to meet unique reporting requirements. Also, automate the refund process and initiate dunning notifications to settle unpaid invoices without manual intervention.