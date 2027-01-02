---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90d08bd7ac2f6fee762e830a67f6b54ec226b46069d9ae89d75c865c4e8f6cfb
title: GetMemberActiveSegmentsInputBuilder Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/ns-loyaltymanagement/getmemberactivesegmentsinputbuilder/apex-class-loyaltymanagement-getmemberactivesegmentsinputbuilder.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-class-loyaltymanagement-getmemberactivesegmentsinputbuilder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 336347a157b38d72e109c7dae1992cae41ee5d70760549fc936cf588b46785a8
products:
  - Loyalty Management
---

# GetMemberActiveSegmentsInputBuilder Class

Contains methods to build an instance of the `LoyaltyManagement.GetMemberActiveSegmentsInput` class.

## Namespace

[LoyaltyManagement](https://developer.salesforce.com/docs/marketing/loyalty-api/apex-namespace-loyaltymanagement.md)

-   **[GetMemberActiveSegmentsInputBuilder Methods](#getmemberactivesegmentsinputbuilder-methods)**  


## GetMemberActiveSegmentsInputBuilder Methods

The following are methods for `GetMemberActiveSegmentsInputBuilder`.

-   **[build()](#build)**  


    Returns an instance of the `LoyaltyManagement.GetMemberActiveSegmentsInput` object.

-   **[setLoyaltyProgramMemberID(loyaltyProgramMemberID)](#setloyaltyprogrammemberidloyaltyprogrammemberid)**  


    Represents the ID of the loyalty program member to retrieve associated active segments for. This is a required field.

-   **[setSegmentIds(segmentIds)](#setsegmentidssegmentids)**  


    Represents a comma-delimited list of segmentIds to retrieve for the specified member's associated segments.


### `build()`

Returns an instance of the `LoyaltyManagement.GetMemberActiveSegmentsInput` object.

#### Signature

`public LoyaltyManagement.GetMemberActiveSegmentsInput build()`



#### Return Value

Type: [LoyaltyManagement.GetMemberActiveSegmentsInput](https://developer.salesforce.com/docs/marketing/loyalty-api/getmemberactivesegmentsinput/apex-class-loyaltymanagement-getmemberactivesegmentsinput.md#getmemberactivesegmentsinput-class)

### `setLoyaltyProgramMemberID(loyaltyProgramMemberID)`

Represents the ID of the loyalty program member to retrieve associated active segments for. This is a required field.

#### Signature

`public LoyaltyManagement.GetMemberActiveSegmentsInputBuilder setLoyaltyProgramMemberID(String loyaltyProgramMemberID)`



#### Parameters

**_loyaltyProgramMemberID_**

Type: String

#### Return Value

Type: [LoyaltyManagement.GetMemberActiveSegmentsInputBuilder](#getmemberactivesegmentsinputbuilder-class)

### `setSegmentIds(segmentIds)`

Represents a comma-delimited list of segmentIds to retrieve for the specified member's associated segments.

#### Signature

`public LoyaltyManagement.GetMemberActiveSegmentsInputBuilder setSegmentIds(List<String> segmentIds)`



#### Parameters

**_segmentIds_**

Type: List\<String>

#### Return Value

Type: [LoyaltyManagement.GetMemberActiveSegmentsInputBuilder](#getmemberactivesegmentsinputbuilder-class)

