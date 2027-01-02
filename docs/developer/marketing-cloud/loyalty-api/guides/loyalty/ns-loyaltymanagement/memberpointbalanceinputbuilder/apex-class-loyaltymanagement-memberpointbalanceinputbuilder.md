---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e19af81ea8e89cdaf2561efd7f9788613b416b352f5e4ec40053c436fffb185
title: MemberPointBalanceInputBuilder Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/ns-loyaltymanagement/memberpointbalanceinputbuilder/apex-class-loyaltymanagement-memberpointbalanceinputbuilder.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-class-loyaltymanagement-memberpointbalanceinputbuilder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e5d55793bf908e8a22981e0398374de3da3ac465ccbc483805213a1175c439e
products:
  - Loyalty Management
---

# MemberPointBalanceInputBuilder Class

Contains methods to build an instance of the `LoyaltyManagement.MemberPointsBalanceInput` class.

## Namespace

[LoyaltyManagement](https://developer.salesforce.com/docs/marketing/loyalty-api/apex-namespace-loyaltymanagement.md)

-   **[MemberPointBalanceInputBuilder Methods](#memberpointbalanceinputbuilder-methods)**  


## MemberPointBalanceInputBuilder Methods

The following are methods for `MemberPointBalanceInputBuilder`.

-   **[build()](#build)**  


    Returns an instance of the `LoyaltyManagement.MemberPointsBalanceInput` object.

-   **[setLoyaltyProgramMemberId(loyaltyProgramMemberId)](#setloyaltyprogrammemberidloyaltyprogrammemberid)**  


    Represents the ID of the loyalty program member whose points balance is to be fetched. This is a required field.

-   **[setProgramCurrencyName(programCurrencyName)](#setprogramcurrencynameprogramcurrencyname)**  


    Represents the name of the program currency. This is a required field.

-   **[setProgramName(programName)](#setprogramnameprogramname)**  


    Represents the name of the loyalty program. This is a required field.


### `build()`

Returns an instance of the `LoyaltyManagement.MemberPointsBalanceInput` object.

#### Signature

`public LoyaltyManagement.MemberPointBalanceInput build()`



#### Return Value

Type: [LoyaltyManagement.MemberPointBalanceInput](https://developer.salesforce.com/docs/marketing/loyalty-api/memberpointbalanceinput/apex-class-loyaltymanagement-memberpointbalanceinput.md#memberpointbalanceinput-class)

### `setLoyaltyProgramMemberId(loyaltyProgramMemberId)`

Represents the ID of the loyalty program member whose points balance is to be fetched. This is a required field.

#### Signature

`public LoyaltyManagement.MemberPointBalanceInputBuilder setLoyaltyProgramMemberId(String loyaltyProgramMemberId)`



#### Parameters

**_loyaltyProgramMemberId_**

Type: String

#### Return Value

Type: [LoyaltyManagement.MemberPointBalanceInputBuilder](#memberpointbalanceinputbuilder-class)

### `setProgramCurrencyName(programCurrencyName)`

Represents the name of the program currency. This is a required field.

#### Signature

`public LoyaltyManagement.MemberPointBalanceInputBuilder setProgramCurrencyName(String programCurrencyName)`



#### Parameters

**_programCurrencyName_**

Type: String

#### Return Value

Type: [LoyaltyManagement.MemberPointBalanceInputBuilder](#memberpointbalanceinputbuilder-class)

### `setProgramName(programName)`

Represents the name of the loyalty program. This is a required field.

#### Signature

`public LoyaltyManagement.MemberPointBalanceInputBuilder setProgramName(String programName)`



#### Parameters

**_programName_**

Type: String

#### Return Value

Type: [LoyaltyManagement.MemberPointBalanceInputBuilder](#memberpointbalanceinputbuilder-class)

