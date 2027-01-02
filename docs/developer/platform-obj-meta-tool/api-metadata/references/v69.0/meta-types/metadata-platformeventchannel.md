---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ec1489a89b06e0af7e0e210824e04be1581e4044259abd6eb49c2b6b8619e73
title: PlatformEventChannel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-platformeventchannel.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-platformeventchannel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da30f8df1f957f70c6af1379c43186747d7cd4f209e3473dd5b44becd3fcc9e3
products:
  - Salesforce Platform
---
# PlatformEventChannel

Represents a channel that you can subscribe to in order to receive a stream of events. In API version 46.0 and earlier, it is the default standard channel for change data capture events. In API version 47.0 and later, it is a custom channel for change data capture events.

The default standard channel corresponds to the entity selection in the Change Data Capture page in Setup. A custom channel is a channel that you define using this metadata type. Starting in API version 47.0, the channel doesn’t contain the selected entities, which are represented each by PlatformEventChannelMember.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

PlatformEventChannel components have the suffix `.platformEventChannel` and are stored in the `platformEventChannels` folder.

## Version

Introduced in API version 45.0.

## Special Access Rules

You must have the Customize Application permission to deploy and retrieve this type.

## Fields

### channelMembers

- **Type:** PlatformEventChannel​SelectedEntity[]
- **Required:** No
- **Description:** Removed. A list of event names of entities, including standard and custom objects, selected for Change Data Capture notifications.

**note:** This field is removed in API version 47.0 and later and is available only in API versions 45.0 and 46.0. In API version 47.0 and later, the channel members are each defined in a PlatformEventChannelMember component.

### channelType

- **Type:** PlatformEventChannelType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The channel type.
- **Possible values:**
  - **data** — Change Data Capture channel corresponding to the selected entities.
  - **event** — A channel that contains platform events.

### eventType

- **Type:** PlatformEventChannelEventType (enumeration of type string)
- **Required:** No
- **Introduced:** API version 61.0
- **Description:** The type of events that the channel can hold. A channel can hold only one type of events. Use this field to optionally specify a specific type of events for a channel in combination with the `channelType` field.
- **Possible values:**
  - **custom** — The channel contains custom platform events. This value is valid with the `channelType` of `event`.
  - **data** — The channel contains change data capture events. This value is valid with the `channelType` of `data`.
  - **monitoring** — The channel contains Real-Time Event Monitoring events. This value is valid with the `channelType` of `event`.
  - **standard** — Reserved for internal use.

### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. The channel label.

## PlatformEventChannelSelectedEntity Type

**note:** This field type is removed in API version 47.0 and later and is available only in API versions 45.0 and 46.0.

**note:** This field type is removed in API version 47.0 and later and is available only in API versions 45.0 and 46.0.

### Fields

#### selectedEntity

- **Type:** string
- **Required:** Yes
- **Description:** Required. The event name of an entity selected for Change Data Capture notifications. For example, for the Account standard object, the name is `AccountChangeEvent`, or for a custom object MyObject__c, the name is `MyObject__ChangeEvent`.

## Declarative Metadata Sample Definition for a Custom Channel

The PlatformEventChannel component contains the label of the custom channel and the channel type.

```
<?xml version="1.0" encoding="UTF-8"?>
<PlatformEventChannel xmlns="http://soap.sforce.com/2006/04/metadata">
    <channelType>data</channelType>
    <label>Custom Channel for Sales Events</label>
</PlatformEventChannel>
```

This `package.xml` references the previous definition. The custom channel name is `SalesEvents__chn`.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>SalesEvents__chn</members>
        <name>PlatformEventChannel</name>
    </types>
    <version>68.0</version>
</Package>
```

## Usage

The createMetadata() and deleteMetadata() calls aren’t supported with the PlatformEventChannel metadata type.

In API version 47.0 and later, you can’t deploy or retrieve the ChangeEvents standard channel.

You can't delete the ChangeEvents standard channel with `destructiveChanges.xml`, but you can delete channel members using the PlatformEventChannelMember type with `destructiveChanges.xml`.

You can delete a custom channel with `destructiveChanges.xml`. If you delete a custom channel, all its member PlatformEventChannelMember components are also deleted.

You can update only the `fullName` field and the `label` field of a PlatformEventChannel component.

## Wildcard Support in the Manifest File

To deploy or retrieve all custom channels, specify the wildcard character `*` (asterisk) in the `<members>` field.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>PlatformEventChannel</name>
    </types>
    <version>68.0</version>
</Package>
```

## Upgrading to Version 47.0 or Later From an Earlier Version

The `channelMembers` field of the PlatformEventChannel type is removed in API version 47.0 and later. As a result, PlatformEventChannel components created in prior versions can’t be deployed using a later API version but you can deploy them in the same API version they were created with.

To deploy a custom channel component using API version 47.0 and later, upgrade the PlatformEventChannel definition by removing the `<channelMembers>` fields. For the ChangeEvents standard channel, it can’t be deployed or retrieved, so delete the PlatformEventChannel definition file.

For example, if you had custom channel called SalesEvents__chn, this could be your custom channel definition in API version 46.0.

```
<?xml version="1.0" encoding="UTF-8"?>
<PlatformEventChannel xmlns="http://soap.sforce.com/2006/04/metadata">
 <channelMembers>
 <selectedEntity>AccountChangeEvent</selectedEntity>
 </channelMembers>
 <channelMembers>
 <selectedEntity>ContactChangeEvent</selectedEntity>
 </channelMembers>
 <channelType>data</channelType>
 <label>Sales Events</label>
</PlatformEventChannel>
```

To upgrade to version 47.0 or later, you would replace the custom channel definition with this definition, which doesn’t contain any channel members.

```
<?xml version="1.0" encoding="UTF-8"?>
<PlatformEventChannel xmlns="http://soap.sforce.com/2006/04/metadata">
 <channelType>data</channelType>
 <label>SalesEvents__chn</label>
</PlatformEventChannel>
```

For each channel member that is part of either a custom or the standard ChangeEvents channel, add a PlatformEventChannelMember metadata component. Also, in the `package.xml` file, reference both the PlatformEventChannel and PlatformEventChannelMember components.

For example, this PlatformEventChannelMember component is for the AccountChangeEvent member.

```
<?xml version="1.0" encoding="UTF-8"?>
<PlatformEventChannelMember xmlns="http://soap.sforce.com/2006/04/metadata">
 <eventChannel>SalesEvents__chn</eventChannel>
 <selectedEntity>AccountChangeEvent</selectedEntity>
</PlatformEventChannelMember>
```

For more information, see [PlatformEventChannelMember](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-platformeventchannelmember.md).

For an example of a custom channel that holds custom platform events and Real-Time Event Monitoring events, see [Group Platform Events into One Stream with a Custom Channel](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_subscribe_custom_channels.htm) in the Platform Events Developer Guide.

