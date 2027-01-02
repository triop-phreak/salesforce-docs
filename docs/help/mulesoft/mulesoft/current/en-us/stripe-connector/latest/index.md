---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9d6cc298d57cd76b3c554d7f115893fbf7c235ed5bb68482ccdc25dc4f9f5b9c
title: Stripe Connector 1.0
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/stripe-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/stripe-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4b7267c292bbc0f250699e05105ca9e9990c1eb83a7360aad9442ebe66e2ef13
description: MuleSoft Documentation Site
products:
  - Stripe Connector
release: "1.0"
latest: true
---
---
product: Stripe Connector
version: 1.0
is-latest-version: true
---

# Stripe Connector 1.0

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for Stripe (Stripe Connector) gives you access to the Stripe platform. This
connector exposes the most commonly used operations provided by the Stripe API.

For compatibility information and fixed issues, see the Stripe Connector Release Notes.

## Before You Begin

To use this connector, you must be familiar with:

- The Stripe API

- Anypoint Connectors

- Mule runtime engine (Mule)

- Elements and global elements in a Mule flow

- Creating a Mule app using Anypoint Studio or Anypoint Code Builder

Before creating an app, you must have:

- Credentials to access the Stripe target resource

- Anypoint Studio or Anypoint Code Builder

## Common Use Cases for the Connector

- Sales

  - A company wants to organize all of their sales for the accounting team, so every time a new sale
    is completed in Stripe, it is added as a new row in Google Sheets.

  - The sales team wants to connect Salesforce with Stripe to keep track of potential upsell
    opportunities, so every time there is a new Stripe charge, invoice, order, or refund, a
    Salesforce opportunity is created.

  - A marketing team uses Marketo as their main marketing tool, so every time there is a purchase
    from a new customer in Stripe, a new lead is added for this customer in Marketo.

  - A company uses Zendesk to assign tickets for a variety of tasks based on customer requests.  
    Based on a Zendesk ticket, a customer, subscription, product, or invoice is automatically
    created or updated in Stripe.

- Communication

  - A company wants to be notified in Gmail or Slack whenever there is a new Stripe event, so every
    time there is a new Stripe event, customer, order, refund, invoice, or charge, a custom message
    is sent to Slack or a custom email is sent to Gmail.

  - A company wants to notify previous customers of a new coupon they can use to buy some of their
    items, so every time a new coupon is created, they send an email to a set of customers to
    encourage them to buy certain items.

- Data

  - The sales department wants to visualize data related to customers, subscriptions, orders,
    charges, refunds and events.  
    To do this, they create a spreadsheet in Google Sheets that updates a row every time one of
    these events happens in Stripe. Every quarter, they create a CSV file from this spreadsheet and
    use it as a data source for Tableau. They can then publish this data source to Tableau and
    visualize it there.

## Authentication Types

Stripe Connector connections use an API key connection provider authentication type, which uses API
keys to authenticate requests to Stripe.

For information about configuring the Basic authentication type, see
[Using Anypoint Studio to Configure Stripe Connector](https://docs.mulesoft.com/stripe-connector/latest/stripe-connector-studio).

## Next Step

After you complete the prerequisites, you are ready to create your own app and configure the
connector using [Anypoint Studio](https://docs.mulesoft.com/stripe-connector/latest/stripe-connector-studio).

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Use Exchange to Discover Connectors, Templates, and Examples](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)

- [Salesforce Help](https://help.salesforce.com)
