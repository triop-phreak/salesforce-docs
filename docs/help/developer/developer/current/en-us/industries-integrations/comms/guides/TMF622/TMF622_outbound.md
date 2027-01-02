---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 921bdd7a5326ef7c0e22b943c90a4a0f02362412a2070258aaac1c658a9f3488
title: TMF622 v4 Product Ordering Management API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF622/TMF622_outbound.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/TMF622_outbound.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d26901737c1b4689ec05edb582a17073921dfe34bebeeb3224c415d60c3b4f2
products:
  - Communications
---
# TMF622 v4 Product Ordering Management API

TMF622 provides a standardized mechanism for placing a product order with all of the necessary order parameters. The API consists of a simple set of operations that interact with CRM/Order negotiation systems in a consistent manner.
A product order is created based on a product offering that is defined in a catalog. The product offering identifies the product or set of products that are available to a customer, and includes characteristics such as pricing, product options and market.

## Available In

This API is available in the managed package.

## Prerequisites

- MuleSoft License required: MuleSoft Direct for Communications Cloud (add-on for Communications Cloud) or MuleSoft Anypoint Base Subscription.
- Communications cloud license required: Communications Cloud Growth.
- Org Perm check: IndustriesCPQService

## Sample Request

This is the sample POST request payload.

```
{
    "id" : "801Kj00000ANJgRIAX" //Order Id
}
```
