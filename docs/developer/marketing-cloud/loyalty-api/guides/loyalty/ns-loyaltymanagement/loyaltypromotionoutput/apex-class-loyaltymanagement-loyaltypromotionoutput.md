---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 32ccd9c67fa9f21a83c2cb45a6def5e61f07956666eb8ae4c1f7e71211d09d4a
title: LoyaltyPromotionOutput Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/ns-loyaltymanagement/loyaltypromotionoutput/apex-class-loyaltymanagement-loyaltypromotionoutput.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-class-loyaltymanagement-loyaltypromotionoutput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff89538c82b01a64580e6f563fe1d93ed4c59afb1b16455636ef57fd4de217fd
products:
  - Loyalty Management
---

# LoyaltyPromotionOutput Class

Represents the active promotions based on the specified transaction journal.

## Namespace

[LoyaltyManagement](https://developer.salesforce.com/docs/marketing/loyalty-api/apex-namespace-loyaltymanagement.md)

-   **[LoyaltyPromotionOutput Methods](#loyaltypromotionoutput-methods)**  


## LoyaltyPromotionOutput Methods

The following are methods for `LoyaltyPromotionOutput`.

-   **[getErrors()](#geterrors)**  


    If an error occurred, returns a list providing the error code and description.

-   **[getPromotions()](#getpromotions)**  


    Returns a List of sObject data type that contains the promotion records that are eligible for the transaction journal.

-   **[isSuccess()](#issuccess)**  


    Returns a Boolean that is set to true if the loyalty promotion operation was successful for this object, false otherwise.


### `getErrors()`

If an error occurred, returns a list providing the error code and description.

#### Signature

`public List<LoyaltyManagement.LoyaltyActionError> getErrors()`



#### Return Value

Type: List\<[LoyaltyManagement.LoyaltyActionError](https://developer.salesforce.com/docs/marketing/loyalty-api/loyaltyactionerror/apex-class-loyaltymanagement-loyaltyactionerror.md#loyaltyactionerror-class)>

### `getPromotions()`

Returns a List of sObject data type that contains the promotion records that are eligible for the transaction journal.

#### Signature

`public List<SObject> getPromotions()`



#### Return Value

Type: List\<[SObject](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_sobject.htm)>

### `isSuccess()`

Returns a Boolean that is set to true if the loyalty promotion operation was successful for this object, false otherwise.

#### Signature

`public Boolean isSuccess()`



#### Return Value

Type: Boolean

