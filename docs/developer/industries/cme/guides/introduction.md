---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c511630e5e86e2c10ed91db259e53c119f5521f7d8c89c66f6f68542049590b0
title: Introduction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/introduction.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/introduction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf6785544583be400c4a48e14adc4851c85b94a094e726374868836d1434c56e
products:
  - Industry Solutions
---
# Introduction

Standard cart REST APIs are the next-generation version of the cart-based APIs available in Summer'23. The standard cart APIs and their remote methods provide a layer of abstraction between client application development and the configuration of the underlying CPQ cart-based operation logic. Users can access and manipulate the quote, order, and cart data in the industries Configure, Price, Quote (CPQ).

Following are some of the features of standard cart APIs.

- RESTful Web APIs designed to enable client application users to shop for and order products and services at a much faster rate.
- Deliver the industries-specific CPQ engine on Salesforce core to improve the performance of cart-based operations.
- Optimized for highly interactive cart operations done by contact centre agents and sales representatives with faster processing of the API calls.
- Improve the performance and scalability of the existing cart-based APIs.

## Architecture

Classic Cart APIs run the CPQ engine in managed-package Apex. That path shares governor limits (CPU time, SOQL, and heap size) with other Apex work in the transaction.

When you enable Standard Cart APIs, supported cart operations are routed to Salesforce core (Java) handlers for pricing, cart, and validation. Compiled catalog data is stored in Scale Cache and `CachedAPIResponse__c`. Cart APIs that are not yet on the Standard list continue to run on the Classic Apex path.

Custom implementations that run for both paths must switch dynamically: use `CpqCartDocument` for Standard Cart APIs, and line-item sObjects for Classic Cart APIs. See [Use CpqCartDocument](https://developer.salesforce.com/docs/industries/cme/guide/use-cart-document-cpq.md) and [Cart APIs vs Standard Cart APIs](https://developer.salesforce.com/docs/industries/cme/guide/comms-cart-based-apis-for-industries-cpq.md#cart-apis-vs-standard-cart-apis).

## Cart APIs Data Layer Workflow

The following flow diagram provides high-level overview of CPQ data layer workflow.
![CPQ Data Workflow](https://developer.salesforce.com/docs/media/LWC_CPQ_Flowchart_3.png "CPQ Data Workflow")

Before you begin, [Check Feature Compatibility](https://developer.salesforce.com/docs/industries/cme/guide/review-the-considerations.md) for using the standard cart APIs. Review [Known Limitations](https://developer.salesforce.com/docs/industries/cme/guide/standard-cart-known-limitations.md) for behaviors that still differ from Classic Cart APIs.
