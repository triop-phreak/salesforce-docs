---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2004cc1dff083643ee81971fb06b3c0a021937ea5ba6d65b01bcf2c87daa3115
title: Communities Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-communities-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-communities-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 981913580973c3eb0de3135356ce0410970e133170d331dc1e3f6c201e4060b9
products:
  - Salesforce Platform
---

# Communities Class

Get information about Experience Cloud sites in your org.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## Communities Methods

These methods are for `Communities`. All methods are static.

-   **[getCommunities()](#getcommunities)**  


    Get a list of Experience Cloud sites that the context user has access to.

-   **[getCommunities(communityStatus)](#getcommunitiescommunitystatus)**  


    Get a list of Experience Cloud sites with the specified status that the context user has access to.

-   **[getCommunity(communityId)](#getcommunitycommunityid)**  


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

-   `Live`
-   `Inactive`
-   `UnderConstruction`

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

