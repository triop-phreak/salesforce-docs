---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e86ee26c1d949b08fa810f15cd1bd5fdc927583e35b9e0986fdd6d5fa1aa25cd
title: Integrate Your Mobile Applications
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-engagement-mobile-sdk/guides/c360a-api-engagement-mobile-sdk.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 01895a4e3af474c3b022a449713eb9c8a88cd962310ae3a847ea1d1f87d0c56b
products:
  - Data 360
---
# Integrate Your Mobile Applications

**note:** As of October 14, 2025, Data Cloud has been rebranded to Data 360. During this transition, you may see references to Data Cloud in our application and documentation. While the name is new, the functionality and content remains unchanged.

Integrate your mobile applications with Data 360 by using the Data 360 Module for the Engagement Mobile SDK. This integration captures rich behavioral and demographic data from customers, along with app lifecycle and screen navigation events. By collecting these events, Data 360 creates a unified customer profile that enables hyper-personalized engagement across multiple Salesforce clouds, including Marketing, Commerce, and Service.

## Prerequisites

To use the Data 360 Module, create a Salesforce data source connector and copy your tenant-specific endpoint. Start by logging into Data 360 and navigating to Websites and Mobile Apps. Create an [app connector](https://help.salesforce.com/s/articleView?id=data.c360_a_web_mobile_app_connector.htm) to configure your data sources.

To initialize the Data 360 Module, you'll need the `appSourceId` and tenant-specific endpoint from your web data connector.

## SDK Versions

The Engagement Mobile SDK currently supports two major versions: [Version 3.x](https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-v3.md) and [Version 2.x](https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-v2.md). To take advantage of the latest features and improvements, upgrade to Version 3.x.

## Download the SDK

Download the binaries for the Data 360 Module from the official repositories.

- [Android SDK](https://github.com/salesforce-marketingcloud/mobile-sdk-cdp-android)
- [iOS SDK](https://github.com/salesforce-marketingcloud/mobile-sdk-cdp-ios)

## Additional Resources

- [**API Reference**](https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-api-reference.md)

  - : Complete API documentation and reference guide for the Engagement Mobile SDK.

- [**Event Specifications**](https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-event-specifications.md)

  - : Detailed specifications for all supported events in the Engagement Mobile SDK.

- [**Schema Mappings**](https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-schema-mappings.md)

  - : Standard scheme mappings for ecommerce use cases, including comprehensive descriptions of each event definition.
