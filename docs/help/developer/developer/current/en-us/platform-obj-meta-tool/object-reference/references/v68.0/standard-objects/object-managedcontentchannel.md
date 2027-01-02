---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c4f5c7d90be49e4adc69a4fb0464f83b4c32e4983d89d3c09dcce60352b6233b
title: ManagedContentChannel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-managedcontentchannel.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-managedcontentchannel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4863e6b04d8325f21fb87004769d6ba49a16b004d9fe3aaf4f843591f9a6c52
products:
  - Salesforce Platform
---
# ManagedContentChannel

Represents the details of a CMS channel. CMS channels correspond to managed content publishing endpoints. They deliver published content from your Salesforce CMS workspaces to an audience.

## Version

Introduced in API version 55.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- `ManagedContentChannel` is available when the Digital Experiences app is enabled.

## Fields

### CacheControlMaxAge

- **Type:** long
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 55.0
- **Description:** The amount of time, in seconds, it takes for a requested CMS content resource in the CMS channel to expire before a new request for the resource must be made.

### Domain

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 55.0
- **Description:** The domain for a public channel. Only public channels can have an assigned domain.

Possible value is:

- mydomain.cdn.salesforce-experience.com

  **note:** The `mydomain` value is specific to the domain of the channel.

### DomainHostName

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 55.0
- **Description:** The hostname of the domain assigned to the CMS channel. Only public channels can have an assigned domain.

### MediaCacheControlMaxAge

- **Type:** long
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 57.0
- **Description:** The amount of time, in seconds, it takes for a requested CMS image or document content resource in the CMS channel to expire before a new request for the resource must be made.

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** Name of the CMS channel.

### OptionsIsCacheControlPublic

- **Type:** boolean
- **Properties:** Filter
- **Description:** When `true`, the CMS channel connection type is public. When `false`, the cache control is private. The default value is `false`.

### OptionsIsChannelV2

- **Type:** boolean

### OptionsIsCrossApi

- **Type:** boolean

### OptionsIsDomainLocked

- **Type:** boolean
- **Properties:** Filter
- **Description:** When `true`, the domain set to the channel can’t be changed. Only public channels can have this field set to `true`. If the channel type is `COMMUNITY`, the default value is `true`. For all other channel types, the default value is `false`.

### OptionsIsHighScale

- **Type:** boolean

### OptionsIsMigrated

- **Type:** boolean

### OptionsIsPublicAccess

- **Type:** boolean

### OptionsIsSearchable

- **Type:** boolean
- **Properties:** Filter
- **Description:** When `true`, users can search for all published CMS content types within the channel. The default value is `false`.

### OptionsIsSystemChannel

- **Type:** boolean

### OptionsIsUserDefinedTarget

- **Type:** boolean

### Type

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Introduced:** API version 55.0
- **Description:** The connection type of the CMS channel. The connection type determines which audience can access the CMS content delivered in the channel.
- **Possible values:**
  - **COMMUNITY** — COMMUNITY
  - **CloudToCloud** — CloudToCloud
  - **ConnectedApp** — ConnectedApp
  - **PublicUnauthenticated** — PublicUnauthenticated
  - **Record** — Record
  - **UserPermission** — UserPermission

## Usage

`ManagedContentChannel` can be queried through the public sObject API. Use this object to retrieve information for a specific CMS channel.

