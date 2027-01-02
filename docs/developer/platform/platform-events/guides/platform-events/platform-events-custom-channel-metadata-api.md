---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3102dcd15b8c11ffb8265b09c48f275c5a5ae62ce3dc215153ed70dbef6ee3ea
title: "Metadata API Example: Create a Custom Channel and Add Platform Events"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-custom-channel-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-custom-channel-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 188b73646621b6526ece046a2a66b323d49b940cdf5abf640f24ad961c626ff0
products:
  - Salesforce Platform
---

# Metadata API Example: Create a Custom Channel and Add Platform Events

Instead of Tooling API, you can use Metadata API to create a channel and channel member. We recommend using Metadata API as part of the application lifecycle management process to develop, test, deploy, and release your apps to production. If you want to only configure the channel, we recommend using Tooling API with REST.

|User Permissions Needed| |
|-----------------------|--|
|To deploy and retrieve metadata types:|Customize Application|
|To update metadata types:|Modify Metadata Through Metadata API Functions|
|To use Metadata API:|API Enabled|

In this example, you create a channel for orders named Order_Channel__chn, and you add two platform events as members: Order_NorthAmer__e and Order_EMEA__e.

To create a channel and channel member with Metadata API, you can use tools such as Visual Studio Code with the Salesforce Extension pack or Salesforce CLI. For more information, see [Metadata API Developer Tools](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_developer_tools.htm) and [Quick Start: Metadata API](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_quickstart_retrieve.htm) in the *Metadata API Developer Guide*.

This sample custom channel definition is for the `Order_Channel__chn` channel. The file name is `Order_Channel__chn.platformEventChannel`. To have this channel accept platform events, `event` is specified for `channelType`.

```nolang
<?xml version="1.0" encoding="UTF-8"?>
<PlatformEventChannel xmlns="http://soap.sforce.com/2006/04/metadata">
    <channelType>event</channelType>
    <label>Custom Channel for Orders</label>
</PlatformEventChannel>
```

The sample channel member definition associates the custom platform event to the channel. This channel member specifies the platform event, Order_NorthAmer__e, and the channel, Order_Channel__chn. The file name is `Order_Channel_chn_Order_NorthAmer_e.platformEventChannelMember`.

```nolang
<?xml version="1.0" encoding="UTF-8"?>
<PlatformEventChannelMember xmlns="http://soap.sforce.com/2006/04/metadata">
    <eventChannel>Order_Channel__chn</eventChannel>
    <selectedEntity>Order_NorthAmer__e</selectedEntity>
</PlatformEventChannelMember>
```

This channel member specifies the custom platform event, Order_EMEA__e, and the channel, Order_Channel__chn. The file name is `Order_Channel_chn_Order_EMEA_e.platformEventChannelMember`.

```nolang
<?xml version="1.0" encoding="UTF-8"?>
<PlatformEventChannelMember xmlns="http://soap.sforce.com/2006/04/metadata">
    <eventChannel>Order_Channel__chn</eventChannel>
    <selectedEntity>Order_EMEA__e</selectedEntity>
</PlatformEventChannelMember>
```

This package.xml file references the channel and its two channel members.

```nolang
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Order_Channel__chn</members>
        <name>PlatformEventChannel</name>
    </types>
    <types>
        <members>Order_Channel_chn_Order_NorthAmer_e</members>
        <name>PlatformEventChannelMember</name>
    </types>
    <types>
        <members>Order_Channel_chn_Order_EMEA_e</members>
        <name>PlatformEventChannelMember</name>
    </types>
    <version>68.0</version>
</Package>
```

**See Also**  


-   [*Metadata API Developer Guide*: PlatformEventChannel](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_platformeventchannel.htm)
-   [*Metadata API Developer Guide*: PlatformEventChannelMember](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_platformeventchannelmember.htm)

