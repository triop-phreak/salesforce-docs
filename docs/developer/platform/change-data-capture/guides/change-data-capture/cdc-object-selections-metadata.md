---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 657792692c29420fe13e62a82ac5266f98af8b8362688c34043a439e82468703
title: Select Objects for Change Notifications with Metadata API and Tooling API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-object-selections-metadata.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-object-selections-metadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0d62a1a973b81e3bd38889bc055f76e9239fec324d8310375705277283ff088
products:
  - Salesforce Platform
---

# Select Objects for Change Notifications with Metadata API and Tooling API

Use PlatformEventChannelMember in Metadata API or Tooling API to create or retrieve object event selections for the default standard channel or a custom channel. The default standard channel, ChangeEvents, corresponds to the selections that you configure in Setup in the Change Data Capture page. For a custom channel, the selections are set when you create the channel member. The `SelectedEntity` field in PlatformEventChannelMember represents a selected event.

**note:** Selections made in PlatformEventChannelMember for a custom channel aren’t reflected in the Change Data Capture page. The Change Data Capture page shows selections only for the default standard channel, ChangeEvents, and not for custom channels. To find out which entities are selected for custom channels, perform a SOQL query on [PlatformEventChannelMember](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_platformeventchannelmember.htm) in Tooling API.

To learn how to select objects with Metadata API, see [PlatformEventChannelMember](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_platformeventchannelmember.htm) in the [*Metadata API Developer Guide*](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm).

To learn how to select objects with Tooling API, see [PlatformEventChannelMember](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_platformeventchannelmember.htm) in the [*Tooling API Developer Guide*](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/intro_api_tooling.htm).

To learn about custom channels, see [Compose Streams of Change Data Capture Notifications with Custom Channels](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-custom-channel.md), [PlatformEventChannel](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_platformeventchannel.htm) in the [*Metadata API Developer Guide*](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm), and [PlatformEventChannel](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_platformeventchannel.htm) in the [*Tooling API Developer Guide*](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/intro_api_tooling.htm).

Starting with API version 47.0, you define channel member components and channels separately in Metadata API. In API version 45.0 and 46.0, members are included in the PlatformEventChannel component.

**See Also**  


-   [Change Data Capture Allocations](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-allocations.md)

