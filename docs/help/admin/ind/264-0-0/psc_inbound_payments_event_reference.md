---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3ac802dfafbbb031f16bf7ff26a8d3cb96bd54da2457fada069b82ae7c63fff
title: PaymentIntentEvent Reference
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_inbound_payments_event_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_event_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f5d94806bb173176d0e4c6aff2a45ad06b84bbfd8d058a47ed9463dfc667b33
description: PaymentIntentEvent is a public platform event that Salesforce Payments publishes when a payment capture succeeds.
products:
  - Public Sector
release: "264"
---
# PaymentIntentEvent Reference

PaymentIntentEvent is a public platform event that Salesforce Payments publishes when a payment capture succeeds.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

PaymentIntentEvent signals downstream systems that Salesforce can apply a payment to an invoice and a fee.

## Publisher and Subscriber

Salesforce Payments publishes the event automatically after it captures a payment through a configured gateway. You don't need to configure anything.

An out-of-the-box subscriber ships with Inbound Payments. The subscriber reconciles the captured payment with the related Regulatory Transaction Fee record and Invoice record. For the sequence of steps that the subscriber performs, see [How Payment Reconciliation Works](https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_reconciliation.htm&release=264.0.0&type=5 "Reconciliation links a captured payment back to the invoice and the fee that it belongs to.").

## Subscription Options

PaymentIntentEvent is a public event, so you can subscribe your own automation to it. Subscribe by using either of these options.

- An Apex trigger on PaymentIntentEvent
- A platform event-triggered flow on PaymentIntentEvent

Use PaymentIntentEvent to trigger custom logic on payment capture. For example, send a downstream integration message, create a follow-up task for an agency employee, or update an unrelated record.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note Custom subscribers run in parallel with the out-of-the-box subscriber. Custom logic doesn't block or replace standard reconciliation.