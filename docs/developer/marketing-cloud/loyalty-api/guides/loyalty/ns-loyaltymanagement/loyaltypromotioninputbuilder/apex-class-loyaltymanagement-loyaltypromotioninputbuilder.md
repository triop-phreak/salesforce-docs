---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 21c1ff319a9bd12fba775358850284db113a5a683b81489671e5339aa5425594
title: LoyaltyPromotionInputBuilder Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/ns-loyaltymanagement/loyaltypromotioninputbuilder/apex-class-loyaltymanagement-loyaltypromotioninputbuilder.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-class-loyaltymanagement-loyaltypromotioninputbuilder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a07bc6e646db6787990cf7d4b8f38e97413e7ab7ac9365463de9e7624af53d25
products:
  - Loyalty Management
---

# LoyaltyPromotionInputBuilder Class

Contains methods to build an instance of the `LoyaltyManagement.LoyaltyPromotionInput` class.

## Namespace

[LoyaltyManagement](https://developer.salesforce.com/docs/marketing/loyalty-api/apex-namespace-loyaltymanagement.md)

-   **[LoyaltyPromotionInputBuilder Methods](#loyaltypromotioninputbuilder-methods)**  


## LoyaltyPromotionInputBuilder Methods

The following are methods for `LoyaltyPromotionInputBuilder`.

-   **[build()](#build)**  


    Returns an instance of the `LoyaltyManagement.LoyaltyPromotionInput` object.

-   **[setJournalId(journalId)](#setjournalidjournalid)**  


    Represents the ID of an Accrual or Redemption type Transaction Journal record that retrieval of active loyalty promotions is based on. This is a required field.


### `build()`

Returns an instance of the `LoyaltyManagement.LoyaltyPromotionInput` object.

#### Signature

`public LoyaltyManagement.LoyaltyPromotionInput build()`



#### Return Value

Type: [LoyaltyManagement.LoyaltyPromotionInput](https://developer.salesforce.com/docs/marketing/loyalty-api/loyaltypromotioninput/apex-class-loyaltymanagement-loyaltypromotioninput.md#loyaltypromotioninput-class)

### `setJournalId(journalId)`

Represents the ID of an Accrual or Redemption type Transaction Journal record that retrieval of active loyalty promotions is based on. This is a required field.

#### Signature

`public LoyaltyManagement.LoyaltyPromotionInputBuilder setJournalId(String journalId)`



#### Parameters

**_journalId_**

Type: String

#### Return Value

Type: [LoyaltyManagement.LoyaltyPromotionInputBuilder](#loyaltypromotioninputbuilder-class)

