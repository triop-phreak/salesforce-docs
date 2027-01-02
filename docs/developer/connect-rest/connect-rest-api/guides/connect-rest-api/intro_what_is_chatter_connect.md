---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 291377a18a0b0493135b7c42126a61e204042da0c71d8395a3b2f28043676427
title: Connect REST API Developer Guide
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/connect-rest-api/guides/connect-rest-api/intro_what_is_chatter_connect.md
canonical_url: https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_what_is_chatter_connect.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4389d09c2cc0f524c82e3f8262a13026f9d1cc0a5c31df64bee3fb832bacd11
products:
  - Salesforce Platform
---
# Connect REST API Developer Guide

> Starting in July 2026, the [API reference](https://developer.salesforce.com/docs/platform/connect-rest-api/references/) is powered by OpenAPI specifications with a unified, single-page layout. The new experience brings many changes that are covered in this blog post: [Introducing a New Connect REST API Experience](https://developer.salesforce.com/blogs/2026/07/introducing-a-new-connect-rest-api-experience).

Integrate mobile apps, intranet sites, and third-party web applications with Salesforce using Connect REST API. Responses are localized, structured for presentation, and can be filtered to contain only what the app needs.

| Required Editions                                                                                                                      |
| -------------------------------------------------------------------------------------------------------------------------------------- |
| Available in: All editions except **Personal** Edition. In addition, some features require Chatter to be enabled for the organization. |

Connect REST API provides programmatic access to B2B Commerce, CMS managed content, Experience Cloud sites, files, notifications, topics, and more. Use Connect REST API to display Chatter feeds, users, and groups, especially in mobile applications.

**note:** Many Connect REST API resource actions are exposed as static methods on Apex classes in the `ConnectApi` namespace. These classes are called Connect in Apex. Use [Connect in Apex](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_connect_api.htm) to create custom experiences in Salesforce. Connect in Apex is available in all organizations and editions that have Apex enabled.

- **[Connect REST API Introduction](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_working_with_chatter_connect.md)**  
  Consider the Connect REST API architecture, rate limits, and how the resources, requests, and responses work.
- **[Connect REST API Quick Start](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/quickstart.md)**  
  Connect to Salesforce and authenticate, then make a request to Connect REST API.
- **[Connect REST API Features](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/features.md)**  
  Work with some Connect REST API features and see examples.
- **[Connect REST API Resources](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-core)**  
  See the Connect REST API reference.
- **[Chatter REST API Resources](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter)**  
  See the Chatter REST API reference. These REST API resources require Chatter and have a per user, per application, per hour rate limit. This rate limit is different from other Connect REST API resources. When you exceed the rate limit, Chatter REST API resources return a 503 Service Unavailable error code.
- **[Chatter Feeds REST API Resources](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter-feeds)**  
  See the Chatter Feeds REST API reference for Chatter feeds, feed elements, and comments. These REST API resources require Chatter and have a per user, per application, per hour rate limit. This rate limit is different from other Connect REST API resources. When you exceed the rate limit, Chatter REST API resources return a 503 Service Unavailable error code.

## API Reference

The [Connect REST API Reference](https://developer.salesforce.com/docs/platform/connect-rest-api/references/) is grouped into distinct API families, including [Agentforce](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-agentforce), [Chatter](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter), [Chatter Feeds](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter-feeds), [CMS](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-cms), [Commerce](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-commerce), [Experience Cloud](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-experience-cloud), [Files and Folders](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-files), and [Personalization](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-personalization), some of which were previously included in the main [Connect REST API Resources](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-core). For an overview of each family, see [About the API Families](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-about).
