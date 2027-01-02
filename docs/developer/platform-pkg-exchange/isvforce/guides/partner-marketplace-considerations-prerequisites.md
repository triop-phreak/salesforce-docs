---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2a85a9d32642ad5edba42ebd6731a30cdfba86e4d6283d7468e328df0f26a28
title: Prerequisites and Considerations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/partner-marketplace-considerations-prerequisites.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/partner-marketplace-considerations-prerequisites.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d0c8384472b226aea0be5ed82f526828273152001b3f714b1be9aa9c7c245b8c
products:
  - AppExchange
---

# Prerequisites and Considerations

There are a few prerequisites and considerations to review before setting up the Go-To-Market (GTM) app.

**Audience:** ISV Partners Using the Go-To-Market (GTM) App

## Prerequisites

- Be an existing ISVForce Salesforce partner who is enrolled in the AgentExchange Partner Program.
- Have a seat-based managed package that is associated with your Salesforce org.
- Set up USD as a currency in your Partner Business org. Private offers contain currency fields, which must be in USD.
- Execute a Partner Application Distribution Agreement (PADA), or update your existing distribution agreement, with Salesforce that incorporates the [AgentExchange Go-To-Market App Terms](https://www.salesforce.com/company/legal/partner-agreements/).

## Considerations

- US Customers: The GTM app is available to US-based customers only.
- New Customers: The GTM app can only be used to transact with customers that are new to the partner. You can’t sell new products to existing customers.
- Seat-based: Only seat-based managed packages, native to the Salesforce Platform, are supported in the GTM app. Layered and consumption-based pricing options aren’t supported.
- Permission set licenses requirements: Permission set licenses (PSL) are only supported in second-generation packaging (2GP) managed packages.
- Contracts: 12-month contracts are required. To prevent issues, make sure that the customer has an active Salesforce contract for more than 12 months, or intends to renew the contract for the underlying required Salesforce product.
- Payment terms:
  - The default and supported payment term is NET30.
  - Invoices are sent to the customer one day before the order start date.
  - Payment is due upfront for the full order value each billing year; multi-year contracts are billed annually rather than for the full contract term at once.
  - ACH debit is the supported payment method.
- Renewals, cancelations, refunds: Customer orders don't automatically renew. Offer and order cancellations, and partner-initiated refunds to customers, aren't supported currently.
