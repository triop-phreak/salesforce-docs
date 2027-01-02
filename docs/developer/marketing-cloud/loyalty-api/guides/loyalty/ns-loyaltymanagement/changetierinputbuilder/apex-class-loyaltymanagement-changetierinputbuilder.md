---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c9a65f272a5c9992fcc0f31a2d43c796f84ca1608f7c08fc34c3d8fe6c543aca
title: ChangeTierInputBuilder Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/ns-loyaltymanagement/changetierinputbuilder/apex-class-loyaltymanagement-changetierinputbuilder.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-class-loyaltymanagement-changetierinputbuilder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c145ef6e8210a999042d4b75f3a3f5f32bb6dd9e14e4dc2679bd82af8d739c19
products:
  - Loyalty Management
---

# ChangeTierInputBuilder Class

Contains methods to build an instance of the `LoyaltyManagement.ChangeTierInput` class.

## Namespace

[LoyaltyManagement](https://developer.salesforce.com/docs/marketing/loyalty-api/apex-namespace-loyaltymanagement.md)

-   **[ChangeTierInputBuilder Methods](#changetierinputbuilder-methods)**  


## ChangeTierInputBuilder Methods

The following are methods for `ChangeTierInputBuilder`.

-   **[build()](#build)**  


    Returns an instance of the `LoyaltyManagement.ChangeTierInput` object.

-   **[setChangeReason(changeReason)](#setchangereasonchangereason)**  


    Represents the reason to change a member tier.

-   **[setLoyaltyProgramMemberId(loyaltyProgramMemberId)](#setloyaltyprogrammemberidloyaltyprogrammemberid)**  


    Represents the ID of the loyalty program member. This is a required field.

-   **[setProgramName(programName)](#setprogramnameprogramname)**  


    Represents the loyalty program name associated with the tier. This is a required field.

-   **[setTargetTierName(targetTierName)](#settargettiernametargettiername)**  


    Represents the new tier to associate with the loyalty program member. This is a required field.

-   **[setTierGroupName(tierGroupName)](#settiergroupnametiergroupname)**  


    Represents the name of the loyalty tier group. This is a required field.


### `build()`

Returns an instance of the `LoyaltyManagement.ChangeTierInput` object.

#### Signature

`public LoyaltyManagement.ChangeTierInput build()`



#### Return Value

Type: [LoyaltyManagement.ChangeTierInput](https://developer.salesforce.com/docs/marketing/loyalty-api/changetierinput/apex-class-loyaltymanagement-changetierinput.md#changetierinput-class)

### `setChangeReason(changeReason)`

Represents the reason to change a member tier.

#### Signature

`public LoyaltyManagement.ChangeTierInputBuilder setChangeReason(String changeReason)`



#### Parameters

**_changeReason_**

Type: String

#### Return Value

Type: [LoyaltyManagement.ChangeTierInputBuilder](#changetierinputbuilder-class)

### `setLoyaltyProgramMemberId(loyaltyProgramMemberId)`

Represents the ID of the loyalty program member. This is a required field.

#### Signature

`public LoyaltyManagement.ChangeTierInputBuilder setLoyaltyProgramMemberId(String loyaltyProgramMemberId)`



#### Parameters

**_loyaltyProgramMemberId_**

Type: String

#### Return Value

Type: [LoyaltyManagement.ChangeTierInputBuilder](#changetierinputbuilder-class)

### `setProgramName(programName)`

Represents the loyalty program name associated with the tier. This is a required field.

#### Signature

`public LoyaltyManagement.ChangeTierInputBuilder setProgramName(String programName)`



#### Parameters

**_programName_**

Type: String

#### Return Value

Type: [LoyaltyManagement.ChangeTierInputBuilder](#changetierinputbuilder-class)

### `setTargetTierName(targetTierName)`

Represents the new tier to associate with the loyalty program member. This is a required field.

#### Signature

`public LoyaltyManagement.ChangeTierInputBuilder setTargetTierName(String targetTierName)`



#### Parameters

**_targetTierName_**

Type: String

#### Return Value

Type: [LoyaltyManagement.ChangeTierInputBuilder](#changetierinputbuilder-class)

### `setTierGroupName(tierGroupName)`

Represents the name of the loyalty tier group. This is a required field.

#### Signature

`public LoyaltyManagement.ChangeTierInputBuilder setTierGroupName(String tierGroupName)`



#### Parameters

**_tierGroupName_**

Type: String

#### Return Value

Type: [LoyaltyManagement.ChangeTierInputBuilder](#changetierinputbuilder-class)

