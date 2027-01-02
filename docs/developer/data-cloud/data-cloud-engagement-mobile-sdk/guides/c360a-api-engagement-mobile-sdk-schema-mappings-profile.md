---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6ff01fadd66b35dc3bf9e5cd2bc1c330d60ab7350603dec77329b5a15feec5fc
title: Profile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-engagement-mobile-sdk/guides/c360a-api-engagement-mobile-sdk-schema-mappings-profile.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-schema-mappings-profile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c7107fca036c59cb5665c6f49967dfcadb7159c24f8f1a33da558683858c77f
products:
  - Data 360
---
# Profile

Descriptions for how the Data 360 Module for the Engagement Mobile SDK profile changes map to each profile event definition in the recommended mobile schema within

- [**Contact Point Address Schema**](https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-contact-point-address-schema.md)

  - : Use the contact point address schema to capture profile data to map to individual data streams. An address contains a mix of required and optional fields. In order to create the contact point and map it to the individual, all required fields must be provided.

- [**Contact Point Email Schema**](https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-contact-point-email-schema.md)

  - : Use the contact point email schema to capture profile data to map to individual data streams.

- [**Contact Point Phone Schema**](https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-contact-point-phone-schema.md)

  - : Use the contact point phone schema to capture profile data to map to individual data streams.

- [**Identity Schema**](https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-identity-schema.md)

  - : Capturing profile data is achieved through the mobile SDK's identity component. The component sets and tracks various profile attributes and emit identity events, which the Data 360 Module listens for. These identity events can contain an aggregate for several contact point profile data streams.

- [**Party Identification Schema**](https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-party-identification-schema.md)

  - : Use the party identification schema to capture profile data to map to individual data streams.
