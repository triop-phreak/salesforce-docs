---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25bce9c409406e2385cd2521a244825212095c8d901fb770308cf86c52990c53
title: ManagedContentSpaces Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-managedcontentspaces-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-managedcontentspaces-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30f0cb17a51a1dd3676ab4206bf283d30233430361e53ff3f5c6a69e6b896549
products:
  - Salesforce Platform
---

# ManagedContentSpaces Class

Create, get, update, or delete a managed content space. Get channels in a managed content space. Add or remove channels from a managed content space.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## ManagedContentSpaces Methods

These methods are for `ManagedContentSpaces`. All methods are static.

-   **[deleteManagedContentSpace(contentSpaceId)](#deletemanagedcontentspacecontentspaceid)**  


    Delete a managed content space.

-   **[getManagedContentSpace(contentSpaceId)](#getmanagedcontentspacecontentspaceid)**  


    Get a managed content space.

-   **[getManagedContentSpaceChannels(contentSpaceId, pageParam, pageSize)](#getmanagedcontentspacechannelscontentspaceid-pageparam-pagesize)**  


    Get channels for a managed content space.

-   **[getManagedContentSpaces(pageParam, pageSize, nameFragment)](#getmanagedcontentspacespageparam-pagesize-namefragment)**  


    Get managed content spaces.

-   **[patchManagedContentSpace(contentSpaceId, ManagedContentSpaceUpdateInput)](#patchmanagedcontentspacecontentspaceid-managedcontentspaceupdateinput)**  


    Update the name or description of a managed content space.

-   **[patchManagedContentSpaceChannels(contentSpaceId, spaceChannels)](#patchmanagedcontentspacechannelscontentspaceid-spacechannels)**  


    Add or remove channels from a managed content space.

-   **[postManagedContentSpace(ManagedContentSpaceInput)](#postmanagedcontentspacemanagedcontentspaceinput)**  


    Create a managed content space.


### `deleteManagedContentSpace(contentSpaceId)`

Delete a managed content space.

#### API Version

68.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentSpaceDeleteRepresentation deleteManagedContentSpace(String contentSpaceId)`



#### Parameters

- _contentSpaceId_

    - : Type: String

      ID of the managed content space.

#### Return Value

Type: [`ConnectApi.ManagedContentSpaceDeleteRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-space-delete.md)

### `getManagedContentSpace(contentSpaceId)`

Get a managed content space.

#### API Version

64.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentSpace getManagedContentSpace(String contentSpaceId)`



#### Parameters

- _contentSpaceId_

    - : Type: String

      ID of the managed content space.

#### Return Value

Type: [`ConnectApi.ManagedContentSpace`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-space.md)

### `getManagedContentSpaceChannels(contentSpaceId, pageParam, pageSize)`

Get channels for a managed content space.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentSpaceChannelsRepresentation getManagedContentSpaceChannels(String contentSpaceId, Integer pageParam, Integer pageSize)`



#### Parameters

- _contentSpaceId_

    - : Type: String

      ID of the managed content space.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Number of items per page. Valid values are from 1 through 250. If you pass in `null`, the default size is 25. Items are sorted by the last modified date.

#### Return Value

Type: [`ConnectApi.ManagedContentSpaceChannelsRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-space-channels.md)

### `getManagedContentSpaces(pageParam, pageSize, nameFragment)`

Get managed content spaces.

#### API Version

64.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentSpaceCollectionRepresentation getManagedContentSpaces(Integer pageParam, Integer pageSize, String nameFragment)`



#### Parameters

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 250. If you pass in `null`, the default size is 25.

- _nameFragment_

    - : Type: String

      Name fragment to filter spaces that contain the value in the workspace name.

#### Return Value

Type: [`ConnectApi.ManagedContentSpaceCollectionRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-space-collection.md)

### `patchManagedContentSpace(contentSpaceId, ManagedContentSpaceUpdateInput)`

Update the name or description of a managed content space.

#### API Version

64.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentSpace patchManagedContentSpace(String contentSpaceId, ConnectApi.ManagedContentSpaceUpdateInput ManagedContentSpaceUpdateInput)`



#### Parameters

- _contentSpaceId_

    - : Type: String

      ID of the managed content space.

- _ManagedContentSpaceUpdateInput_

    - : Type: [`ConnectApi.ManagedContentSpaceUpdateInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-managed-content-space-update.md)

      `ConnectApi.ManagedContentSpaceUpdateInput` class with the updated name or description.

#### Return Value

Type: [`ConnectApi.ManagedContentSpace`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-space.md)

### `patchManagedContentSpaceChannels(contentSpaceId, spaceChannels)`

Add or remove channels from a managed content space.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentSpaceChannelsRepresentation patchManagedContentSpaceChannels(String contentSpaceId, ConnectApi.ManagedContentSpaceChannelsInputRepresentation spaceChannels)`



#### Parameters

- _contentSpaceId_

    - : Type: String

      ID of the managed content space.

- _spaceChannels_

    - : Type: [`ConnectApi.ManagedContentSpaceChannelsInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-managed-content-space-channels.md)

      `ConnectApi.ManagedContentSpaceChannelsInputRepresentation` input class with the channels to add or remove from the managed content space.

#### Return Value

Type: [`ConnectApi.ManagedContentSpaceChannelsRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-space-channels.md)

### `postManagedContentSpace(ManagedContentSpaceInput)`

Create a managed content space.

#### API Version

64.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ManagedContentSpace postManagedContentSpace(ConnectApi.ManagedContentSpaceInput ManagedContentSpaceInput)`



#### Parameters

- _ManagedContentSpaceInput_

    - : Type: [`ConnectApi.ManagedContentSpaceInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-managed-content-space.md)

      `ConnectApi.ManagedContentSpaceInput` class describing the space to create.

#### Return Value

Type: [`ConnectApi.ManagedContentSpace`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-managed-content-space.md)

