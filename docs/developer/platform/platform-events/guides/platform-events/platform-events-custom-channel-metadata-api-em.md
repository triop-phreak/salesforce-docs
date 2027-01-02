---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d352a95e210def811b66c16c0315c0dc2d5e13b732b2efd0fb5542cb3e3be6d
title: "Metadata API Example: Create a Custom Channel and Add Real-Time Event Monitoring Events"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-custom-channel-metadata-api-em.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-custom-channel-metadata-api-em.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6112eb7b8ab0882ce0c8513989021c3b6aa3f7fc5a25cf4c060391a03f2a07e8
products:
  - Salesforce Platform
---

# Metadata API Example: Create a Custom Channel and Add Real-Time Event Monitoring Events

You can use Metadata API to create a channel and channel member. We recommend using Metadata API as part of the application lifecycle management process to develop, test, deploy, and release your apps to production. If you want to only configure the channel, we recommend using Tooling API with REST.

|User Permissions Needed| |
|-----------------------|--|
|To deploy and retrieve metadata types:|Customize Application|
|To update metadata types:|Modify Metadata Through Metadata API Functions|
|To use Metadata API:|API Enabled|
|To use Real-Time Event Monitoring events:|Salesforce Shield or Event Monitoring add-on subscription and the View Real-Time Event Monitoring Data user permission.|

In this example, you create a channel for Real-Time Event Monitoring events named `Event_Monitoring_Channel__chn` by using the `eventType` field in PlatformEventChannel. Also, you add two Real-Time Event Monitoring events as members: ApiAnomalyEvent and FileEvent.

To create a channel and channel member with Metadata API, you can use tools such as Visual Studio Code with the Salesforce Extension pack or Salesforce CLI. See [Metadata API Developer Tools](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_developer_tools.htm) and [Quick Start: Metadata API](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_quickstart_retrieve.htm) in the *Metadata API Developer Guide*.

This sample custom channel definition is for the `Event_Monitoring_Channel__chn` channel. The file name is `Event_Monitoring_Channel__chn.platformEventChannel`. To have this channel accept Real-Time Event Monitoring events, `event` is specified for `channelType` and `monitoring` is specified for `eventType`.

```nolang
<?xml version="1.0" encoding="UTF-8"?>
<PlatformEventChannel xmlns="http://soap.sforce.com/2006/04/metadata">
    <channelType>event</channelType>
    <eventType>monitoring</eventType>
    <label>Custom Channel for Real-Time Event Monitoring events</label>
</PlatformEventChannel>
```

This channel member definition associates ApiAnomalyEvent to the channel. The file name is `Event_Monitoring_Channel_chn_ApiAnomalyEvent.platformEventChannelMember`.

```nolang
<?xml version="1.0" encoding="UTF-8"?>
<PlatformEventChannelMember xmlns="http://soap.sforce.com/2006/04/metadata">
    <eventChannel>Event_Monitoring_Channel__chn</eventChannel>
    <selectedEntity>ApiAnomalyEvent</selectedEntity>
</PlatformEventChannelMember>
```

This sample channel member definition associates FileEvent to the channel. The file name is `Event_Monitoring_Channel_chn_FileEvent.platformEventChannelMember`.

```nolang
<?xml version="1.0" encoding="UTF-8"?>
<PlatformEventChannelMember xmlns="http://soap.sforce.com/2006/04/metadata">
    <eventChannel>Event_Monitoring_Channel__chn</eventChannel>
    <selectedEntity>FileEvent</selectedEntity>
</PlatformEventChannelMember>
```

This package.xml file references the channel and its two channel members.

```nolang
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Event_Monitoring_Channel__chn</members>
        <name>PlatformEventChannel</name>
    </types>
    <types>
        <members>Event_Monitoring_Channel_chn_ApiAnomalyEvent</members>
        <name>PlatformEventChannelMember</name>
    </types>
    <types>
        <members>Event_Monitoring_Channel_chn_FileEvent</members>
        <name>PlatformEventChannelMember</name>
    </types>
    <version>68.0</version>
</Package>
```

Before you subscribe to the `Event_Monitoring_Channel__chn` channel, enable Real-Time Event Monitoring and streaming for the specific events. See [Enable Access to Real-Time Event Monitoring](https://help.salesforce.com/s/articleView?id=xcloud.real_time_event_monitoring_enable.htm&type=5) and [Manage Real-Time Event Monitoring Events](https://help.salesforce.com/s/articleView?id=xcloud.event_monitoring_monitor_events_with_event_manager.htm&type=5) in Salesforce Help.

To subscribe to the channel, see [Subscribe to the Channel](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-custom-channel-subscribe.md) and use `/event/Event_Monitoring_Channel__chn` for the `TOPIC` parameter. After you start the subscription, perform some actions in the Salesforce org to cause some events to be generated. For example, to receive FileEvent events on the channel, download a document.

**See Also**  


-   [*Platform Events Developer Guide*: ApiAnomalyEvent](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/sforce_api_objects_apianomalyevent.htm)
-   [*Platform Events Developer Guide*: FileEvent](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/sforce_api_objects_fileevent.htm)
-   [*Metadata API Developer Guide*: PlatformEventChannel](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_platformeventchannel.htm)
-   [*Metadata API Developer Guide*: PlatformEventChannelMember](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_platformeventchannelmember.htm)

