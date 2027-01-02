---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba0fe497198ed07b9b3dbd7a18a0bfbc003534f82251d751e590fcba50aeb170
title: Communities Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-communities-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-communities-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6548fc36d3bbb76027f1267ddb320fd01116e325859dfce557463c12cb263223
products:
  - Salesforce Platform
---

# Communities Class

Get information about Experience Cloud sites in your org.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## Communities Methods

These methods are for `Communities`. All methods are static.

- **[getCommunities()](#getcommunities)**


    Get a list of Experience Cloud sites that the context user has access to.

- **[getCommunities(communityStatus)](#getcommunitiescommunitystatus)**


    Get a list of Experience Cloud sites with the specified status that the context user has access to.

- **[getCommunities(status, frameworkType)](#getcommunitiesstatus-frameworktype)**

  Get a list of Experience Cloud sites with the specified status and framework type that the context user has access to.

- **[getCommunity(communityId)](#getcommunitycommunityid)**


    Get information about an Experience Cloud site.

### `getCommunities()`

Get a list of Experience Cloud sites that the context user has access to.

#### API Version

28.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CommunityPage getCommunities()`


#### Return Value

Type: [`ConnectApi.CommunityPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-communitypage.md)

### `getCommunities(communityStatus)`

Get a list of Experience Cloud sites with the specified status that the context user has access to.

#### API Version

28.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CommunityPage getCommunities(ConnectApi.CommunityStatus communityStatus)`


#### Parameters

**_communityStatus_**

Type: `ConnectApi.​CommunityStatus`

_communityStatus_—Status of the Experience Cloud site. Values are:

- `Live`
- `Inactive`
- `UnderConstruction`

#### Return Value

Type: [`ConnectApi.CommunityPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-communitypage.md)

### `getCommunities(status, frameworkType)`

Get a list of Experience Cloud sites with the specified status and framework type that the context user has access to.

#### API Version

69.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CommunityPage getCommunities(ConnectApi.CommunityStatus status, ConnectApi.ExperienceFrameworkType frameworkType)`


#### Parameters

- _status_

  - : Type: [`ConnectApi.CommunityStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommunitystatus)

    Status of the experience Cloud site. Values are:

    - Live
    - Inactive
    - UnderConstruction

- _frameworkType_

  - : Type: [`ConnectApi.ExperienceFrameworkType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiexperienceframeworktype)

    Framework type of the Experience Cloud site. Value is `Mfw` for multi-framework.

#### Return Value

Type: [`ConnectApi.CommunityPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-communitypage.md)

### `getCommunity(communityId)`

Get information about an Experience Cloud site.

#### API Version

28.0

#### Available to Guest Users

35.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.Community getCommunity(String communityId)`


#### Parameters

- _communityId_

  - : Type: String

    ID of an Experience Cloud site. You can’t specify `null` or `internal`.

#### Return Value

Type: [`ConnectApi.​Community`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-community.md)
