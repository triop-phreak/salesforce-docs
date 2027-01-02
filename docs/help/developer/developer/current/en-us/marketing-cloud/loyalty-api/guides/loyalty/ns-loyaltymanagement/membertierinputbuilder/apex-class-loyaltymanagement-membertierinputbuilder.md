---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e94c675c54cc88bf978a401143babbb7b7aa67f0a34c54143e32ae11d90cf83e
title: MemberTierInputBuilder Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/ns-loyaltymanagement/membertierinputbuilder/apex-class-loyaltymanagement-membertierinputbuilder.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-class-loyaltymanagement-membertierinputbuilder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d2774da36e3552e90a5340a54e979b7d6dd54a2fe5ebf3d590a2039f1920dcd4
products:
  - Loyalty Management
---

# MemberTierInputBuilder Class

Contains methods to build an instance of the `LoyaltyManagement.MemberTierInput` class.

## Namespace

[LoyaltyManagement](https://developer.salesforce.com/docs/marketing/loyalty-api/apex-namespace-loyaltymanagement.md)

-   **[MemberTierInputBuilder Methods](#membertierinputbuilder-methods)**  


## MemberTierInputBuilder Methods

The following are methods for `MemberTierInputBuilder`.

-   **[build()](#build)**  


    Returns an instance of the `LoyaltyManagement.MemberTierInput` object.

-   **[setLoyaltyProgramMemberId(loyaltyProgramMemberId)](#setloyaltyprogrammemberidloyaltyprogrammemberid)**  


    Represents the ID of the loyalty program member whose tier details are to be fetched. This is a required field.

-   **[setProgramName(programName)](#setprogramnameprogramname)**  


    Represents the loyalty program name associated with the tier.

-   **[setTierGroupName(tierGroupName)](#settiergroupnametiergroupname)**  


    Represents the name of the tier group. This is a required field.


### `build()`

Returns an instance of the `LoyaltyManagement.MemberTierInput` object.

#### Signature

`public LoyaltyManagement.MemberTierInput build()`



#### Return Value

Type: [LoyaltyManagement.MemberTierInput](https://developer.salesforce.com/docs/marketing/loyalty-api/membertierinput/apex-class-loyaltymanagement-membertierinput.md#membertierinput-class)

### `setLoyaltyProgramMemberId(loyaltyProgramMemberId)`

Represents the ID of the loyalty program member whose tier details are to be fetched. This is a required field.

#### Signature

`public LoyaltyManagement.MemberTierInputBuilder setLoyaltyProgramMemberId(String loyaltyProgramMemberId)`



#### Parameters

**_loyaltyProgramMemberId_**

Type: String

#### Return Value

Type: [LoyaltyManagement.MemberTierInputBuilder](#membertierinputbuilder-class)

### `setProgramName(programName)`

Represents the loyalty program name associated with the tier.

#### Signature

`public LoyaltyManagement.MemberTierInputBuilder setProgramName(String programName)`



#### Parameters

**_programName_**

Type: String

#### Return Value

Type: [LoyaltyManagement.MemberTierInputBuilder](#membertierinputbuilder-class)

### `setTierGroupName(tierGroupName)`

Represents the name of the tier group. This is a required field.

#### Signature

`public LoyaltyManagement.MemberTierInputBuilder setTierGroupName(String tierGroupName)`



#### Parameters

**_tierGroupName_**

Type: String

#### Return Value

Type: [LoyaltyManagement.MemberTierInputBuilder](#membertierinputbuilder-class)

