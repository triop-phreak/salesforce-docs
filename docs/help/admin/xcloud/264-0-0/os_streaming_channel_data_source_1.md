---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 996d7acbc37b17803340e38e194b0ed95bbc0ce645fc556f6d88cf63ee63692f
title: Streaming Channel Data Source (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_streaming_channel_data_source_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_streaming_channel_data_source_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df4cb4fe70628e504a92eb8f7e0c98b6719ea6c8668b9e903463bef506b6ef9b
description: For the managed package runtime, the Streaming Channel API type uses the Streaming API to send notifications of general events that are not tied to Salesforce data changes.
products:
  - Omnistudio
release: "264"
---
# Streaming Channel Data Source (Managed Package)

For the managed package runtime, the Streaming Channel API type uses the Streaming API to send notifications of general events that are not tied to Salesforce data changes.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Use the Streaming Channel API when you want to send and receive notifications based on custom events that you specify. You can use Streaming Channel API for any application that sends custom notifications, such as a Chat application.

Streaming API is known as Generic Streaming in Salesforce. For details, see [Generic Streaming](https://developer.salesforce.com/docs/atlas.en-us.api_streaming.meta/api_streaming/generic_streaming_intro.htm#generic_streaming_intro) in the Salesforce Streaming API Developer's Guide.

For example, use the Streaming Channel data source for a Chat application for the users in your org.

![Org Chat](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/orgchat.png)

- **[Configuring a Streaming Channel Data Source (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configuring_a_streaming_channel_data_source.htm&release=264.0.0&type=5)**  
    For the managed package runtime, enable the Streaming Channel data source to send and receive notifications based on custom events that you specify.