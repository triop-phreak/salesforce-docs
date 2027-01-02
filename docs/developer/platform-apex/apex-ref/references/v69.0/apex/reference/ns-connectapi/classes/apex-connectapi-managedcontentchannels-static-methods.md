---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a0edc18251d98c495886a9feac831dbec524169ec4dc3fa896738c11a4bfb3c8
title: ManagedContentChannels Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-managedcontentchannels-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-managedcontentchannels-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b70554c335696fbfe0e1f22bf743ff905aee2764ab402d5d4cc7bdf949107faa
products:
  - Salesforce Platform
---

# ManagedContentChannels Class

Get managed content channels. Create, get, update, or delete a managed content channel.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## ManagedContentChannels Methods

These methods are for `ManagedContentChannels`. All methods are static.

-   **[deleteManagedContentChannel(channelId)](#deletemanagedcontentchannelchannelid)**  


    Delete a managed content channel.

-   **[getManagedContentChannel(channelId)](#getmanagedcontentchannelchannelid)**  


    Get a managed content channel.

-   **[getManagedContentChannels(pageParam, pageSize, showDetails)](#getmanagedcontentchannelspageparam-pagesize-showdetails)**  


    Get managed content channels.

-   **[patchManagedContentChannel(channelId, ManagedContentChannelInput)](#patchmanagedcontentchannelchannelid-managedcontentchannelinput)**  


    Update a managed content channel.

-   **[postManagedContentChannel(ManagedContentCreateInputParam)](#postmanagedcontentchannelmanagedcontentcreateinputparam)**  


    Create a managed content channel.


### `deleteManagedContentChannel(channelId)`

Delete a managed content channel.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

`public static Void deleteManagedContentChannel(String channelId)`



#### Parameters

- _channelId_

    - : Type: String

      ID of the managed content channel to delete.

#### Return Value

Type: Void

### `getManagedContentChannel(channelId)`

Get a managed content channel.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentChannel getManagedContentChannel(String channelId)`



#### Parameters

- _channelId_

    - : Type: String

      ID of the managed content channel.

#### Return Value

Type: [`ConnectApi.ManagedContentChannel`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-channel.md)

### `getManagedContentChannels(pageParam, pageSize, showDetails)`

Get managed content channels.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentChannelsRepresentation getManagedContentChannels(Integer pageParam, Integer pageSize, Boolean showDetails)`



#### Parameters

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 250. If you pass in `null`, the default size is 25.

- _showDetails_

    - : Type: Boolean

      Specifies whether to show the channels’ detailed information (`true`) or summary information only (`false`). If you pass in `null`, the default is `false`.

#### Return Value

Type: [`ConnectApi.ManagedContentChannelsRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-channels.md)

### `patchManagedContentChannel(channelId, ManagedContentChannelInput)`

Update a managed content channel.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentChannel patchManagedContentChannel(String channelId, ConnectApi.ManagedContentChannelUpdateRepresentation ManagedContentChannelInput)`



#### Parameters

- _channelId_

    - : Type: String

      ID of the managed content channel to update.

- _ManagedContentChannelInput_

    - : Type: [`ConnectApi.ManagedContentChannelUpdateRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-managed-content-channel-update-representatio.md)

      `ConnectApi.ManagedContentChannelUpdateRepresentation` input class with the updates.

#### Return Value

Type: [`ConnectApi.ManagedContentChannel`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-channel.md)

### `postManagedContentChannel(ManagedContentCreateInputParam)`

Create a managed content channel.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentChannel postManagedContentChannel(ConnectApi.ManagedContentChannelCreateRepresentation ManagedContentCreateInputParam)`



#### Parameters

- _ManagedContentCreateInputParam_

    - : Type: [`ConnectApi.ManagedContentChannelCreateRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-managed-content-channel-create-representatio.md)

      `ConnectApi.ManagedContentChannelCreateRepresentation` input class describing the managed content channel.

#### Return Value

Type: [`ConnectApi.ManagedContentChannel`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-channel.md)

