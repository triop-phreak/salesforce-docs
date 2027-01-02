---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b60cf307f50735a023cac9a54bfe792e842f13a712aa9fa021c28455553e2988
title: Compose Streams of Change Data Capture Notifications with Custom Channels
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-custom-channel.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-custom-channel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9aa0299551ebde1fcda0624d7d74381f0f2c0ec0e206fe799e65e68b0907f182
products:
  - Salesforce Platform
---

# Compose Streams of Change Data Capture Notifications with Custom Channels

Create a custom channel if you have multiple subscribers and each subscriber receives change events from a different set of entities. Also, use a custom channel with event enrichment to isolate sending enriched fields in change events on a specific channel. Custom channels group and isolate change events for each subscriber so subscribers receive only the types of events they need.

For example, if a subscriber uses real-time information about sales objects such as Account, Contact, or Order, you can create a custom channel with these objects. When you subscribe to the custom channel, you receive change events only for these objects. Your subscriber doesn’t receive change events of entities selected in another channel.

You can create a custom channel with Metadata API or Tooling API. When you create a custom channel, the objects are selected for notifications when you add a PlatformEventChannelMember. Custom channels can’t be created or viewed in the user interface on the Change Data Capture page. Use Metadata API to deploy or retrieve channel metadata in your org with a supported tool. Use Tooling API to create channels using REST and query channel metadata with SOQL.

Also, you can package channels to distribute with your apps.

In Metadata API, use the PlatformEventChannel metadata type to create a custom channel and the PlatformEventChannelMember type to add the selected event entities. For more information, see [PlatformEventChannel](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_platformeventchannel.htm) and [PlatformEventChannelMember](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_platformeventchannelmember.htm) in the [Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm).

In Tooling API, use the PlatformEventChannel object to create a custom channel and PlatformEventChannelMember to add the selected event entities. For more information, see [PlatformEventChannel](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_platformeventchannel.htm) and [PlatformEventChannelMember](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_platformeventchannelmember.htm) in the [Tooling API](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/intro_api_tooling.htm).

**See Also**  


-   [Subscription Channels](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-subscribe-channels.md)
-   [Required Permissions for Change Event Subscribers](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-security-perms.md)
-   [Change Data Capture Allocations](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-allocations.md)
-   [Enrich Change Events with Extra Fields](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-enrich-intro.md)
-   [Example Diagrams for Channels and Channel Members](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-channel-examples.md)

