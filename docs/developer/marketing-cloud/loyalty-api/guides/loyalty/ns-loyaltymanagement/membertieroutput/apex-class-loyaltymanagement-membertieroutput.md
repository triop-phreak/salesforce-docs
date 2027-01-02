---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bbcb86a018d622307189e8cfbc7cf2f697232d07e206c70cf5a3b283c3aa5582
title: MemberTierOutput Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/ns-loyaltymanagement/membertieroutput/apex-class-loyaltymanagement-membertieroutput.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-class-loyaltymanagement-membertieroutput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e9e0bb097007b040d0ccbc13900031c87b8997993b297ce1fddfd250342136cb
products:
  - Loyalty Management
---

# MemberTierOutput Class

Represents the tier details for a specified loyalty program member.

## Namespace

[LoyaltyManagement](https://developer.salesforce.com/docs/marketing/loyalty-api/apex-namespace-loyaltymanagement.md)

-   **[MemberTierOutput Methods](#membertieroutput-methods)**  


## MemberTierOutput Methods

The following are methods for `MemberTierOutput`.

-   **[getErrors()](#geterrors)**  


    If an error occurred, returns a list providing the error code and description.

-   **[getLoyaltyProgramMemberId()](#getloyaltyprogrammemberid)**  


    Returns a String that contains the loyalty program member ID.

-   **[getMemberTier()](#getmembertier)**  


    Returns a String that contains the name of the tier associated with the program member.

-   **[getProgramName()](#getprogramname)**  


    Returns a String that contains the loyalty program name associated with the tier.

-   **[getSequenceNumber()](#getsequencenumber)**  


    Returns an Integer that contains the ranking of the tier.

-   **[getTierGroupName()](#gettiergroupname)**  


    Returns a String that contains the name of the tier group.

-   **[isSuccess()](#issuccess)**  


    Returns a Boolean that is set to true if the member tier operation was successful for this object, false otherwise.


### `getErrors()`

If an error occurred, returns a list providing the error code and description.

#### Signature

`public List<LoyaltyManagement.LoyaltyActionError> getErrors()`



#### Return Value

Type: List\<[LoyaltyManagement.LoyaltyActionError](https://developer.salesforce.com/docs/marketing/loyalty-api/loyaltyactionerror/apex-class-loyaltymanagement-loyaltyactionerror.md#loyaltyactionerror-class)>

### `getLoyaltyProgramMemberId()`

Returns a String that contains the loyalty program member ID.

#### Signature

`public String getLoyaltyProgramMemberId()`



#### Return Value

Type: String

### `getMemberTier()`

Returns a String that contains the name of the tier associated with the program member.

#### Signature

`public String getMemberTier()`



#### Return Value

Type: String

### `getProgramName()`

Returns a String that contains the loyalty program name associated with the tier.

#### Signature

`public String getProgramName()`



#### Return Value

Type: String

### `getSequenceNumber()`

Returns an Integer that contains the ranking of the tier.

#### Signature

`public Integer getSequenceNumber()`



#### Return Value

Type: Integer

### `getTierGroupName()`

Returns a String that contains the name of the tier group.

#### Signature

`public String getTierGroupName()`



#### Return Value

Type: String

### `isSuccess()`

Returns a Boolean that is set to true if the member tier operation was successful for this object, false otherwise.

#### Signature

`public Boolean isSuccess()`



#### Return Value

Type: Boolean

