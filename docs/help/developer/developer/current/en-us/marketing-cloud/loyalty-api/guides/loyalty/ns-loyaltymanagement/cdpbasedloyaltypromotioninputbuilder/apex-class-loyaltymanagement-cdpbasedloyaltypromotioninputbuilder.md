---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ecd79ebb6003a210fe2a1e53cce8722142a874c1e24863f6b471e1c96011e7d
title: CdpBasedLoyaltyPromotionInputBuilder Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/ns-loyaltymanagement/cdpbasedloyaltypromotioninputbuilder/apex-class-loyaltymanagement-cdpbasedloyaltypromotioninputbuilder.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-class-loyaltymanagement-cdpbasedloyaltypromotioninputbuilder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3bd72a0637893fd2893aa9a9e999111cbb8cbfe0b9267302aa394896d73a4a0e
products:
  - Loyalty Management
---

# CdpBasedLoyaltyPromotionInputBuilder Class

Contains methods to build an instance of the `LoyaltyManagement.CdpBasedLoyaltyPromotionInput` class.

## Namespace

[LoyaltyManagement](https://developer.salesforce.com/docs/marketing/loyalty-api/apex-namespace-loyaltymanagement.md)

-   **[CdpBasedLoyaltyPromotionInputBuilder Methods](#cdpbasedloyaltypromotioninputbuilder-methods)**  


## CdpBasedLoyaltyPromotionInputBuilder Methods

The following are methods for `CdpBasedLoyaltyPromotionInputBuilder`.

-   **[build()](#build)**  


    Returns an instance of the `LoyaltyManagement.CdpBasedLoyaltyPromotionInput` object.

-   **[setMemberId(memberId)](#setmemberidmemberid)**  


    Represents the ID of a loyalty program member for whom promotions must be filtered. This is a required field. Ensure that the member is part of a Data Cloud market segment.

-   **[setPromotions(promotions)](#setpromotionspromotions)**  


    Represents the promotion records to filter the promotions that are applicable to the member's market segment.


### `build()`

Returns an instance of the `LoyaltyManagement.CdpBasedLoyaltyPromotionInput` object.

#### Signature

`public LoyaltyManagement.CdpBasedLoyaltyPromotionInput build()`



#### Return Value

Type: [LoyaltyManagement.CdpBasedLoyaltyPromotionInput](https://developer.salesforce.com/docs/marketing/loyalty-api/cdpbasedloyaltypromotioninput/apex-class-loyaltymanagement-cdpbasedloyaltypromotioninput.md#cdpbasedloyaltypromotioninput-class)

### `setMemberId(memberId)`

Represents the ID of a loyalty program member for whom promotions must be filtered. This is a required field. Ensure that the member is part of a Data Cloud market segment.

#### Signature

`public LoyaltyManagement.CdpBasedLoyaltyPromotionInputBuilder setMemberId(String memberId)`



#### Parameters

**_memberId_**

Type: String

#### Return Value

Type: [LoyaltyManagement.CdpBasedLoyaltyPromotionInputBuilder](#cdpbasedloyaltypromotioninputbuilder-class)

### `setPromotions(promotions)`

Represents the promotion records to filter the promotions that are applicable to the member's market segment.

#### Signature

`public LoyaltyManagement.CdpBasedLoyaltyPromotionInputBuilder setPromotions(List<SObject> promotions)`



#### Parameters

**_promotions_**

Type: List\<[SObject](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_sobject.htm)>

#### Return Value

Type: [LoyaltyManagement.CdpBasedLoyaltyPromotionInputBuilder](#cdpbasedloyaltypromotioninputbuilder-class)

