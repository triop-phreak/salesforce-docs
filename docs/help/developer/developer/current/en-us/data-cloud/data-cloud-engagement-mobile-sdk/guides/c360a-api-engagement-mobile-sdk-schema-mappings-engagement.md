---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 03dddfeea357b060f8918100bfa85e5607c755c31bbd143bf7af17fa5fad5b38
title: Engagement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-engagement-mobile-sdk/guides/c360a-api-engagement-mobile-sdk-schema-mappings-engagement.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-schema-mappings-engagement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2574369286f642464663b0360a62b0966c9303e4696b73d35d2ac846b23fae9d
products:
  - Data 360
---
# Engagement

Descriptions for how the Data 360 Module for Engagement Mobile SDK events map to each engagement event definition from the recommended mobile schema.

- [**Behavior Schema**](https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-behavior-schema.md)

  - : Behavior events are sent to Data 360 as a customer navigates the application where the Data 360 Module for the Engagement Mobile SDK is running. Behavior events can include screen view, and application launch.

- [**Cart Schema**](https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-cart-schema.md)

  - : Map an Engagement Mobile SDK cart event to the cart schema.

- [**Catalog Schema**](https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-catalog-schema.md)

  - : Map an Engagement Mobile SDK catalog event to the catalog schema.

- [**Consent Schema**](https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-consent-schema.md)

  - : Consent Management is used to either grant or revoke consent in the Engagement Mobile SDK. When a customer opts in to tracking, the mobile application sends a `consentLog` event indicating the choice along with other events that got collected. When a customer opts out, a `consentLog` event is sent containing their choice and no other events are sent to Data 360.

- [**Custom Event Schema**](https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-custom-event-schema.md)

  - : Use the event data models provided by the Engagement Mobile SDK for cart event, catalog event, and order event to use the unified data model across Salesforce. You can create and capture a custom event.

- [**Order Schema**](https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-order-schema.md)

  - : An order interaction is a commerce action that captures actions performed by a user to manage new, in progress, or completed orders.
