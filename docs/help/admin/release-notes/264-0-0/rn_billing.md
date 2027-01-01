---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 867ef023da2bee3a1d948cf9b887fa6da83821e4005ab2f8159c27c398df933f
title: Billing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_billing.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_billing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f70bedfed8a147f88e3430b6c89f1e7b67583a504003b948ebe3fcf9cf50a00c
description: Billing introduces key enhancements for flexible revenue operations such as weekly billing, new-sale ramp details, billing frequency changes during amendments, alongside catch-up bill runs and billing forecasts. Accelerate cash collections and recover bad debts by using tracking and visualization tools for collections. Expand payment capabilities and enhance payment flows by using self-service digital wallets, regional payment options, Lightning Web Runtime (LWR) and Aura Experience Cloud components, payment reconciliation, credit balance refunds, and undo refund line application. Extend the Revenue Standard Tax Engine for custom tax rules and orchestrate the entire checkout flow with the Checkout API. Recover failed transaction journals from the JSON payload on Revenue Transaction Error Log records by executing a custom Apex class.
products:
  - Cross Cloud
release: "264"
---
# Billing

Billing introduces key enhancements for flexible revenue operations such as weekly billing, new-sale ramp details, billing frequency changes during amendments, alongside catch-up bill runs and billing forecasts. Accelerate cash collections and recover bad debts by using tracking and visualization tools for collections. Expand payment capabilities and enhance payment flows by using self-service digital wallets, regional payment options, Lightning Web Runtime (LWR) and Aura Experience Cloud components, payment reconciliation, credit balance refunds, and undo refund line application. Extend the Revenue Standard Tax Engine for custom tax rules and orchestrate the entire checkout flow with the Checkout API. Recover failed transaction journals from the JSON payload on Revenue Transaction Error Log records by executing a custom Apex class.

- **[Customer 360](https://help.salesforce.com/s/articleView?id=release-notes.rn_customer360.htm&release=264.0.0&type=5)**  
    Get clear visibility across billing, collections, and invoicing operations. A new timeline view tracks billing schedule lifecycles and milestones, while account-level invoice aging summaries display consolidated balance metrics. Additionally, the new Split Invoices tab provides cross-account visibility and automatically synchronizes posting, voiding, or deleting actions across all linked records.
- **[Billing Schedules and Billing Arrangements](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_schedules_arrangements.htm&release=264.0.0&type=5)**  
    Amend billing frequencies on existing subscriptions or orders. Bill weekly or bill at custom intervals that span longer periods. Skip charges for periods that fall within a future-dated suspension, surface ramp segment identifiers on billing schedules for new-sale ramp deals, and automatically compute price uplifts on multiyear ramp deals, and reconcile billing schedules for early renewals of future-dated orders. Renew a subscription bundle without its termed child products.
- **[Invoice Management](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_invoices.htm&release=264.0.0&type=5)**  
    Invoice each account for every billing schedule group that the account owns or is billed for. Resume billing on migrated schedules without reissuing past invoices, produce invoice documents during batch runs, and embed record fields into invoice and credit memo numbering. Set invoice target dates by calendar day or number of billing periods, track each schedule's periods and milestones on a timeline, review linked split invoices before you act, and forecast upcoming charges before invoices are created.
- **[Tax Management](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_tax_management.htm&release=264.0.0&type=5)**  
    Adapt tax calculations to your business needs without writing Apex code.
- **[Payments and Refunds](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_payments_refunds.htm&release=264.0.0&type=5)**  
    Pass Level 2 and Level 3 payment data via Stripe and Adyen. Support flexible customer payment options through saved digital wallets and regional payment methods. Add Billing Self-Service components on LWR and Aura Experience Cloud sites, refund available credit balances back to the account, automatically reconcile payment advice records with bank statements, and undo refund line applications.
- **[Collections](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_collections.htm&release=264.0.0&type=5)**  
    Improve collections with invoice aging insights and manage critical overdue accounts from a single console.
- **[Orchestrate Cart-to-Cash Checkout Flow With a Single API Call](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_api_updates.htm&release=264.0.0&type=5)**  
    Complete a full purchase journey with the Checkout API, whether you initiate it from an external CPQ system, a website, or a custom sales channel. Simplify integration by using a single API request to create a subscription, generate an invoice, and process and apply the payment, instead of multiple calls.
- **[Recover Failed Transaction Journals Using Payload from Revenue Transaction Error Logs](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_access_request_payload_data_on_rtel.htm&release=264.0.0&type=5)**  
    If transaction journal generation fails for a posted billing transaction, you can view the transaction journal payload on related Revenue Transaction Error Log records. Use the JSON payload with custom TransactionJournalReconciler and TransactionJournalBatchReconciler Apex classes to simplify the recovery of dual transaction journal records automatically.
- **[New and Changed Objects for Billing](https://help.salesforce.com/s/articleView?id=release-notes.rn_new_changed_billing_objects.htm&release=264.0.0&type=5)**  
    Store and access more data with these new and changed Billing objects.
- **[New and Changed Connect REST APIs in Billing](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_new_changed_connect_rest_apis.htm&release=264.0.0&type=5)**  
    Improve checkout-to-cash operations for non-referenced refunds and unified checkout orchestration. You can also automate migration and invoicing workflows more effectively with enhanced scheduler controls, custom credit memo field support, custom billing cycle count, and flexible target-date billing behavior.
- **[Changed Metadata Types in Billing](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_changed_metadata_types.htm&release=264.0.0&type=5)**  
    Enable billing forecasts by deploying and retrieving the org-level setting with Metadata API. Preview future invoice lines before posting to validate ramps, uplifts, amendments, and cancellations in advance.
- **[New Invocable Action in Billing](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_new_changed_invocable_actions.htm&release=264.0.0&type=5)**  
    Automate refund workflows for posted credit memos with a new invocable action.