---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b1ee6b25e4696c0f9ec571b6f6cba8b955e74c77b4ca646553a6b7521a1aeaa5
title: Checkout Management App Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/cma-key-objects.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/cma-key-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc9ab03cd1d66245f2056a5f1d52fe435bcf1b3ae274d2df06c287568ee53a9d
products:
  - AppExchange
---

# Checkout Management App Objects

Subscription plan, subscription, invoice, invoice item, and transaction objects are the foundation of the Checkout Management App (CMA). To get the most out of the CMA, understand what these objects represent and how they relate to each other.

**Audience:** ISV Partners Using the Checkout Management App

The CMA pulls in data from AgentExchange Checkout’s payment partner, Stripe, to populate the subscription plan, subscription, invoice, invoice item, and transaction objects. Here’s a high-level overview of these objects and how they fit together.

![Object relationships in the Checkout Management App](https://developer.salesforce.com/docs/media/cma_object_relationships.png)

|Object|Purpose|Relationships|
|------|-------|-------------|
|Subscription plan (1)|Contains information about the pricing model of an offering. For example, site-wide or per user, billed monthly.|Parent object of:<ul><li>Subscription</li></ul>|
|Subscription (2)|Contains information about the customer’s history and usage of an offering. For example, when the subscription started.|Child object of:<ul><li>Subscription plan</li></ul>Parent object of:<ul><li>Invoice</li><li>Transaction</li></ul>|
|Invoice (3)|Contains billing and payment information for a subscription for a specific time period. For example, the total amount owed by the customer.|Child object of:<ul><li>Subscription</li></ul>Sibling object of:<ul><li>Transaction</li></ul>|
|Invoice item (4)|Contains information about a particular billing and payment event for a specific time period. For example, a one-time credit. Multiple invoice items can be associated with an invoice.|Child object of:<ul><li>Invoice</li></ul>|
|Transaction (5)|Contains information about a customer payment attempt. For example, method of payment and whether it was successful.|Child object of:<ul><li>Subscription</li></ul>Sibling object of:<ul><li>Invoice</li></ul>|

We haven’t listed it in the table, but there’s one more object to be aware of: customer. The customer object contains information about the subscriber and draws from the other objects in the CMA, including subscription, invoice, and transaction.

The CMA automatically syncs new data from Stripe, updating object records as necessary. Remember : syncing is one way and read only, so changes that you make to object records aren’t reflected in Stripe. To update subscription plan, subscription, invoice, invoice item, or transaction data, use the Stripe dashboard or API.

