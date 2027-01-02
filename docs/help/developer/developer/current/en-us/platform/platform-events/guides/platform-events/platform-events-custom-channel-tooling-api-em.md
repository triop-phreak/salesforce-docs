---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d10498dec349abecdba0c59794969b6f32ec01cfbcb1bd79fe3a8382966ed29
title: Create a Custom Channel and Add Real-Time Event Monitoring Events with Tooling API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-custom-channel-tooling-api-em.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-custom-channel-tooling-api-em.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b84c7e7d8ebab5b75b966b3962c24d620b95e8173996f4f8b1e1332d34633ad9
products:
  - Salesforce Platform
---

# Create a Custom Channel and Add Real-Time Event Monitoring Events with Tooling API

Create a channel for Real-Time Event Monitoring events named `Event_Monitoring_Channel__chn` by using the `eventType` field in PlatformEventChannel. Also, add two Real-Time Event Monitoring events as members: ApiAnomalyEvent and FileEvent.

## Before You Begin

|User Permissions Needed| |
|-----------------------|--|
|To create or update PlatformEventChannel and PlatformEventChannelMember objects:|Customize Application|
|To use REST API:|API Enabled|
|To use Real-Time Event Monitoring events:|Salesforce Shield or Event Monitoring add-on subscription and the View Real-Time Event Monitoring Data user permission.|

You can use your preferred REST API tool to perform these steps. We recommend using Postman with the Salesforce Platform APIs collection, which contains handy templates for Salesforce API calls. To set up Postman, see [Quick Start: Connect Postman to Salesforce](https://trailhead.salesforce.com/content/learn/projects/quick-start-connect-postman-to-salesforce) in Trailhead.

1.  Create the channel using PlatformEventChannel, set the `channelType` field to `event` and the `eventType` field to `monitoring`. Send a POST request to this URI.

    ```nolang
    /services/data/v68.0/tooling/sobjects/PlatformEventChannel
    ```

    If you're using Postman, expand **Event Platform** | **Custom Channels** | **Platform Event**, and then click **Create channel**.

2.  Use this request body.

    ```nolang
    {
      "FullName": "Event_Monitoring_Channel__chn",
      "Metadata": {
        "channelType": "event",
        "eventType": "monitoring",
        "label": "Custom Channel for Real-Time Event Monitoring events"
      }
    }
    
    ```

    You receive a response similar to this response.

    ```nolang
    {
      "id": "0YLZM000000CaR74AK",
      "success": true,
      "errors": [],
      "warnings": [],
      "infos": []
    }
    
    ```

3.  Add the Order_NorthAmer__e platform event to the channel using PlatformEventChannelMember. The channel member references the channel it’s part of (Order_Channel__chn) through the `eventChannel` field. Specify the platform event in the `selectedEntity` field. Send a POST request to this URI.

    ```nolang
    /services/data/v68.0/tooling/sobjects/PlatformEventChannelMember
    ```

    If you're using Postman, expand **Event Platform** | **Custom Channels** | **Platform Event**, and then click **Create channel member**.

4.  Use this request body.

    ```nolang
    {
     "FullName": "Event_Monitoring_Channel_chn_ApiAnomalyEvent",
     "Metadata": {
      "eventChannel": "Event_Monitoring_Channel__chn",
      "selectedEntity": "ApiAnomalyEvent"
     }
    }
    ```

    You receive a response similar to this response.

    ```nolang
    {
      "id": "0v8ZM000000CaeZYAS",
      "success": true,
      "errors": [],
      "warnings": [],
      "infos": []
    }
    ```

5.  Add the second channel member that specifies the platform event, Order_EMEA__e. Send a POST request to this URI.

    ```nolang
    /services/data/v68.0/tooling/sobjects/PlatformEventChannelMember
    ```

    If you're using Postman, expand **Event Platform** | **Custom Channels** | **Platform Event**, and click **Create channel member**.

6.  Use this request body.

    ```nolang
    {
     "FullName": "Event_Monitoring_Channel_chn_FileEvent",
     "Metadata": {
      "eventChannel": "Event_Monitoring_Channel__chn",
      "selectedEntity": "FileEvent"
     }
    }
    ```

    You receive a response similar to this response.

    ```nolang
    {
      "id": "0v8ZM0000008OPVYA2",
      "success": true,
      "errors": [],
      "warnings": [],
      "infos": []
    }
    ```


## Next Steps

Before you subscribe to the `Event_Monitoring_Channel__chn` channel, enable Real-Time Event Monitoring and streaming for the specific events. See [Enable Access to Real-Time Event Monitoring](https://help.salesforce.com/s/articleView?id=xcloud.real_time_event_monitoring_enable.htm&type=5) and [Manage Real-Time Event Monitoring Events](https://help.salesforce.com/s/articleView?id=xcloud.event_monitoring_monitor_events_with_event_manager.htm&type=5) in Salesforce Help.

To subscribe to the channel, see [Subscribe to the Channel](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-custom-channel-subscribe.md) and use `/event/Event_Monitoring_Channel__chn` for the `TOPIC` parameter. After you start the subscription, perform some actions in the Salesforce org to cause some events to be generated. For example, to receive FileEvent events on the channel, download a document.

**See Also**  


-   [*Platform Events Developer Guide*: ApiAnomalyEvent](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/sforce_api_objects_apianomalyevent.htm)
-   [*Platform Events Developer Guide*: FileEvent](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/sforce_api_objects_fileevent.htm)
-   [*Tooling API Developer Guide*: PlatformEventChannel](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_platformeventchannel.htm)
-   [*Tooling API Developer Guide*: PlatformEventChannelMember](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_platformeventchannelmember.htm)

