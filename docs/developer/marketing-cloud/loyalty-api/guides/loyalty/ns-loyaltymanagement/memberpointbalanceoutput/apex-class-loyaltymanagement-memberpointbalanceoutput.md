---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a656d5257e7e0622894b1b5e932e20ac6492527793d11b1b8850f0ddf0fbb5ce
title: MemberPointBalanceOutput Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/ns-loyaltymanagement/memberpointbalanceoutput/apex-class-loyaltymanagement-memberpointbalanceoutput.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-class-loyaltymanagement-memberpointbalanceoutput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d91edf4ae43fe4270107074d7ba5472c39181383dd95592f776fa8eed39d8d66
products:
  - Loyalty Management
---

# MemberPointBalanceOutput Class

Represents the loyalty points balance for a specified loyalty program member.

## Namespace

[LoyaltyManagement](https://developer.salesforce.com/docs/marketing/loyalty-api/apex-namespace-loyaltymanagement.md)

-   **[MemberPointBalanceOutput Methods](#memberpointbalanceoutput-methods)**  


## MemberPointBalanceOutput Methods

The following are methods for `MemberPointBalanceOutput`.

-   **[getCurrencyName()](#getcurrencyname)**  


    Returns a String that contains the name of the program currency.

-   **[getErrors()](#geterrors)**  


    If an error occurred, returns a list providing the error code and description.

-   **[getEscrowPointsBalance()](#getescrowpointsbalance)**  


    Returns a Double that contains the escrow points balance for a loyalty program member. These points are yet to be credited from Escrow to the loyalty member’s points balance.

-   **[getLoyaltyProgramMemberId()](#getloyaltyprogrammemberid)**  


    Returns a String that contains the ID of the loyalty program member.

-   **[getPoints()](#getpoints)**  


    Returns a Double that contains the points available for the loyalty program member.

-   **[getProgramName()](#getprogramname)**  


    Returns a String that contains the loyalty program name.

-   **[isSuccess()](#issuccess)**  


    Returns a Boolean that is set to true if the member points operation was successful for this object, false otherwise.


### `getCurrencyName()`

Returns a String that contains the name of the program currency.

#### Signature

`public String getCurrencyName()`



#### Return Value

Type: String

### `getErrors()`

If an error occurred, returns a list providing the error code and description.

#### Signature

`public List<LoyaltyManagement.LoyaltyActionError> getErrors()`



#### Return Value

Type: List\<[LoyaltyManagement.LoyaltyActionError](https://developer.salesforce.com/docs/marketing/loyalty-api/loyaltyactionerror/apex-class-loyaltymanagement-loyaltyactionerror.md#loyaltyactionerror-class)>

### `getEscrowPointsBalance()`

Returns a Double that contains the escrow points balance for a loyalty program member. These points are yet to be credited from Escrow to the loyalty member’s points balance.

#### Signature

`public Double getEscrowPointsBalance()`



#### Return Value

Type: Double

### `getLoyaltyProgramMemberId()`

Returns a String that contains the ID of the loyalty program member.

#### Signature

`public String getLoyaltyProgramMemberId()`



#### Return Value

Type: String

### `getPoints()`

Returns a Double that contains the points available for the loyalty program member.

#### Signature

`public Double getPoints()`



#### Return Value

Type: Double

### `getProgramName()`

Returns a String that contains the loyalty program name.

#### Signature

`public String getProgramName()`



#### Return Value

Type: String

### `isSuccess()`

Returns a Boolean that is set to true if the member points operation was successful for this object, false otherwise.

#### Signature

`public Boolean isSuccess()`



#### Return Value

Type: Boolean

