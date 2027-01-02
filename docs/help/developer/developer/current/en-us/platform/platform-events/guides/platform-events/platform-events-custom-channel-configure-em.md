---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1263385c3aaa5df416d066f15d6b4d8ba5b2e1b5189a57638b1dd917a83da677
title: Create a Custom Channel for Real-Time Event Monitoring Events Using the API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-custom-channel-configure-em.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-custom-channel-configure-em.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 387c26d4f61f4c78cdff78cccc389c922ef1faf65427dec7a94262009e36b5d9
products:
  - Salesforce Platform
---

# Create a Custom Channel for Real-Time Event Monitoring Events Using the API

Let’s walk through the steps to create a channel and add two Real-Time Event Monitoring events via channel members.

-   **[Create a Custom Channel and Add Real-Time Event Monitoring Events with Tooling API](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-custom-channel-tooling-api-em.md)**  


    Create a channel for Real-Time Event Monitoring events named `Event_Monitoring_Channel__chn` by using the `eventType` field in PlatformEventChannel. Also, add two Real-Time Event Monitoring events as members: ApiAnomalyEvent and FileEvent.

-   **[Metadata API Example: Create a Custom Channel and Add Real-Time Event Monitoring Events](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-custom-channel-metadata-api-em.md)**  


    You can use Metadata API to create a channel and channel member. We recommend using Metadata API as part of the application lifecycle management process to develop, test, deploy, and release your apps to production. If you want to only configure the channel, we recommend using Tooling API with REST.


