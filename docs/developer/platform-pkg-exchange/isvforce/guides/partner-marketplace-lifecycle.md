---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae70c6dafaa24940cce51559fce7059249cc34f993e5f6504959675cc3ac54a7
title: Go-To-Market App Transaction Lifecycle
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/partner-marketplace-lifecycle.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/partner-marketplace-lifecycle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b83e6ec6cc8f251abc2b4523059f59078f233d0b922feedb344d22b91811405
products:
  - AppExchange
---

# Go-To-Market App Transaction Lifecycle

Before you begin configuring products or creating offers, it’s important to understand the sequence of events that occur during a transaction. The lifecycle explains what you can expect from creating an offer, to billing, provisioning, payment collection, and payouts. Here’s a visual example of the transaction flow.

**Audience:** ISV Partners Using the Go-To-Market (GTM) App

A transaction consists of two primary processes, the offer and the order. The offer phase ends when a customer accepts an offer, which is when the order phase begins. We outline each stage individually to help you anticipate the sequence of events, the actions that Salesforce automates, and the tasks that require partner or customer involvement.

-   Offer lifecycle: Tracks the offer from creation to customer acceptance. The process includes:
    -   Offer creation
    -   Sending the offer to a customer
    -   Customer acceptance
    -   Converting the offer into an order
-   Order lifecycle: Tracks the order from creation to partner payout. The process includes:
    -   The transition from offer to order
    -   Provisioning
    -   Invoicing
    -   Payment settlement
    -   Payouts

## Offer Lifecycle

The offer serves as the source of truth for downstream processes.

|Offer Stage|Description|
|-----------|-----------|
|Draft offer|The partners define pricing, product quantities, order start date, and included items.|
|Send offer|The partner sends the finalized offer to the customer. The customer receives an email notification and can view the offer on the Your Account page.|
|Customer decision|The customer reviews and either accepts or rejects the offer.|
|Order conversion|When accepted, the offer status changes to Converted, and Salesforce creates a corresponding Partner Order. The order record drives billing and provisioning and includes applicable tax.|

## Order Lifecycle

After a customer accepts an offer, Salesforce automates the steps required to fulfill, bill, and report on the transaction. The Partner Order serves as the operational record that ties provisioning and billing together.

<sfdocstbl><table><col /><col /><thead><tr><th>Stage</th><th>Description</th></tr></thead><tbody><tr><td>Order creation</td><td>Salesforce creates a Partner Order record with the contracted products and quantities. The Partner Order record is based on the Partner Offer record and is read-only.</td></tr><tr><td>Provisioning</td><td><p>The provisioning engine uses fields on the Partner Order record to determine what products to provision, when provisioning begins, and where to allocate licenses. The provisioning status is available on the order record.</p><p>Example:</p><p>When the Service Order Start Date is equal to today and the Partner Service Order Status has a status of Activated, the engine provisions the licenses to the specified org.</p></td></tr><tr><td>Invoicing</td><td>Salesforce automatically generates and sends the customer invoice, reflecting the products and pricing defined in the offer.<ul><li><p>The invoice includes applicable sales tax based on the shipping address of the customer.</p></li><li><p>On the date specified in the Order Start Date field, Salesforce sends the invoice to the customer. The Billing Lead Time field, or prebill days, is one day.</p></li></ul></td></tr><tr><td>Payment Collection</td><td>Stripe collects customer payment on Salesforce’s behalf.</td></tr><tr><td>Partner Payout</td><td>After payment settles, Stripe, after deducting the Salesforce percentage net revenue (PNR) specified in the partner’s agreement with Salesforce, remits the partner’s revenue to the partner’s account, on behalf of Salesforce.</td></tr></tbody></table></sfdocstbl>
