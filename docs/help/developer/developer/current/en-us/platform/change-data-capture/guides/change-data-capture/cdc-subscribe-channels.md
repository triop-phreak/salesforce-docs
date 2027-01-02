---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 544dcedf0d9a841d9760564031bffa82585f409a77e1bc4b19d036a139b440fd
title: Subscription Channels
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-subscribe-channels.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-subscribe-channels.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d40198506c6a11f3835fc6f88d7ca782efd1699bacd1d453b38df65fbb145b64
products:
  - Salesforce Platform
---

# Subscription Channels

A subscription channel is a stream of change events that correspond to one or more entities. You can subscribe to a channel to receive change event notifications for record create, update, delete, and undelete operations. Change Data Capture provides predefined standard channels and you can create your own custom channels. Use the subscription channel that corresponds to the change events you want to receive. The channel name is case-sensitive.

You can subscribe to channels by supplying the channel endpoint. For example, to subscribe to events for all selected entities, subscribe to `/data/ChangeEvents`. Apex triggers can't subscribe to channels but can subscribe to a single event only. For example, you can create an Apex trigger on AccountChangeEvent to subscribe to only Account change events.

## Standard Channels

The ChangeEvents standard channel contains change events from one or more selected entities in a single stream that you can subscribe to. If you expect change events from more than one entity, use the ChangeEvents standard channel. To receive change events on the ChangeEvents channel, select the entities for Change Data Capture. For more information, see [Select Objects for Change Notifications in the User Interface](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-select-objects.md) and [Select Objects for Change Notifications with Metadata API and Tooling API](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-object-selections-metadata.md). Then subscribe to the appropriate channel.

If you expect change events for only a single entity, use single-entity channels. With single-entity channels, you can subscribe to change events from only one custom object or standard object. Select the entity for notifications on the Change Data Capture page in Setup or in a custom channel.

**Standard Channel for All Selected Entities**

```nolang
/data/ChangeEvents
```

**Single-Entity Channel for a Standard Object**

```nolang
/data/<Standard_Object_Name>ChangeEvent
```

For example, the channel to subscribe to change events for Account records is:

```nolang
/data/AccountChangeEvent
```

**Single-Entity Channel for a Custom Object**

```nolang
/data/<Custom_Object_Name>__ChangeEvent
```

For example, the channel to subscribe to change events for Employee__c custom object records is:

```nolang
/data/Employee__ChangeEvent
```

## Custom Channels

Create a custom channel if you have multiple subscribers and each subscriber receives change events from a different set of entities. Also, use a custom channel with event enrichment to isolate sending enriched fields in change events on a specific channel. Custom channels group and isolate change events for each subscriber so subscribers receive only the types of events they need. Entities are automatically selected for change event notifications when you create a custom channel that includes them. A custom channel has the following format.

```nolang
/data/YourChannelName__chn
```

For example, if your channel name is `SalesEvents`, the subscription channel is:

```nolang
/data/SalesEvents__chn
```

**See Also**  


-   [Required Permissions for Change Event Subscribers](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-security-perms.md)
-   [Compose Streams of Change Data Capture Notifications with Custom Channels](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-custom-channel.md)
-   [Enrich Change Events with Extra Fields](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-enrich-intro.md)
-   [Example Diagrams for Channels and Channel Members](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-channel-examples.md)
-   [General Considerations](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-general-considerations.md)

