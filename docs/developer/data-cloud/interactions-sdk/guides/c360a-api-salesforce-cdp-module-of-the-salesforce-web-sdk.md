---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ae33dc9d8c8150eb84bd5c57b22e0d9f286bf9ecf984a54c60124e44de9f8b5
title: Data 360 Module of the Salesforce Interactions SDK
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/interactions-sdk/guides/c360a-api-salesforce-cdp-module-of-the-salesforce-web-sdk.md
canonical_url: https://developer.salesforce.com/docs/data/salesforce-interactions-sdk/guide/c360a-api-salesforce-cdp-module-of-the-salesforce-web-sdk.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e39008f48c8f00b57dfa635623ef8aa7e7b874e2bcb1a1fc287d77fc3fe3b5d8
products:
  - Data 360
---
# Data 360 Module of the Salesforce Interactions SDK

The Data 360 module is an extension of the core Interactions SDK. It acts as the authenticated gateway that sends user activity and profile data from your website to Data 360.

The Data 360 module performs two core functions:

- The module automatically converts the SDK's event structure into the specific, compatible format required by Data 360's ingestion pipelines.
- It authenticates and delivers all events over HTTP to your designated Data 360 Web Connector.

## Configuration and Deployment

This module is automatically included and configured with the instrumentation script provided when setting up a web connector in Data 360.

## Recommended Web Connector Schema

To ensure your data is correctly understood and mapped to the unified data model in Data 360, use the [recommended web connector schema](https://cdn.c360a.salesforce.com/cdp/schemas/260/web-connector-schema.json) when configuring your web connector.

This schema contains standard mappings for common SDK event types:

- Engagement Events

  - Cart Interaction Mapping
  - Catalog Interaction Mapping
  - Order Interaction Mapping
  - Consent Event Mapping

- Profile Events
  - Contact Point Email Mapping
  - Contact Point Phone Mapping
  - Identity Mapping
  - Party Identification Mapping

**See Also**

- [Translation of SDK Events to Web Connector Schemas](https://developer.salesforce.com/docs/data/salesforce-interactions-sdk/guide/c360a-api-translating-sdk-events-to-web-connector-schemas.md)
- [Profile Event Routing](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360a_apit_profile_event_routing.htm)
- [Custom Events](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360a_api_custom_events.htm)
