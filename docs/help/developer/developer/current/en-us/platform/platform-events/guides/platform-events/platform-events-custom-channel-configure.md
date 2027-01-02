---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b14de9d96bebcb8738f29341fa96de195d41c6bffc2bf7de368f3a5a163697d4
title: Create a Custom Channel for Custom Platform Events Using the API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-custom-channel-configure.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-custom-channel-configure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 731f6efd305231ebc6315891cd99bda83f10fe11bf86f632ce8bf57a6dc4c83c
products:
  - Salesforce Platform
---

# Create a Custom Channel for Custom Platform Events Using the API

Let’s walk through the steps to create a channel and add two platform events via channel members. Then, you can subscribe to the channel to validate receiving event messages for platform events.

-   **[Prerequisite: Define Platform Events](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-custom-channel-pe.md)**  


    The custom channel examples depend on a predefined custom platform events called Order_NorthAmer__e and Order_EMEA__e. Before creating the custom channel, define these events in Salesforce.

-   **[Create a Custom Channel and Add Platform Events with Tooling API](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-custom-channel-tooling-api.md)**  


    Create a channel for orders named `Order_Channel__chn`, and add two platform events as members: Order_NorthAmer__e and Order_EMEA__e.

-   **[Metadata API Example: Create a Custom Channel and Add Platform Events](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-custom-channel-metadata-api.md)**  


    Instead of Tooling API, you can use Metadata API to create a channel and channel member. We recommend using Metadata API as part of the application lifecycle management process to develop, test, deploy, and release your apps to production. If you want to only configure the channel, we recommend using Tooling API with REST.

-   **[Subscribe to the Channel](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-custom-channel-subscribe.md)**  


    After creating a custom channel and its members, subscribe to the channel using a Pub/Sub API Java client, and receive event messages.


