---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 00cebafbee63c7ff2bd8e899fca907bb4c81856b594449e5d384120833657878
title: GetMemberActiveSegmentsOutput Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/ns-loyaltymanagement/getmemberactivesegmentsoutput/apex-class-loyaltymanagement-getmemberactivesegmentsoutput.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-class-loyaltymanagement-getmemberactivesegmentsoutput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3effaf98647d0feb4f05734e8281fdee826bb271a86f47b2c988ff65c0e5301f
products:
  - Loyalty Management
---

# GetMemberActiveSegmentsOutput Class

Represents the ist of the active segment IDs that the specified loyalty program member is a part of.

## Namespace

[LoyaltyManagement](https://developer.salesforce.com/docs/marketing/loyalty-api/apex-namespace-loyaltymanagement.md)

-   **[GetMemberActiveSegmentsOutput Methods](#getmemberactivesegmentsoutput-methods)**  


## GetMemberActiveSegmentsOutput Methods

The following are methods for `GetMemberActiveSegmentsOutput`.

-   **[getErrors()](#geterrors)**  


    If an error occurred, returns a list providing the error code and description.

-   **[getMemberSegmentIDs()](#getmembersegmentids)**  


    Returns a comma-delimited list of the active segment IDs that the specified loyalty program member is a part of.

-   **[isSuccess()](#issuccess)**  


    Returns a Boolean that is set to true if the get member active segments operation was successful for this object, false otherwise.


### `getErrors()`

If an error occurred, returns a list providing the error code and description.

#### Signature

`public List<LoyaltyManagement.LoyaltyActionError> getErrors()`



#### Return Value

Type: List\<[LoyaltyManagement.LoyaltyActionError](https://developer.salesforce.com/docs/marketing/loyalty-api/loyaltyactionerror/apex-class-loyaltymanagement-loyaltyactionerror.md#loyaltyactionerror-class)>

### `getMemberSegmentIDs()`

Returns a comma-delimited list of the active segment IDs that the specified loyalty program member is a part of.

**note:** If input segment IDs are passed, then the response is a subset of the specified segment IDs.

#### Signature

`public List<String> getMemberSegmentIDs()`



#### Return Value

Type: List\<String>

### `isSuccess()`

Returns a Boolean that is set to true if the get member active segments operation was successful for this object, false otherwise.

#### Signature

`public Boolean isSuccess()`



#### Return Value

Type: Boolean

