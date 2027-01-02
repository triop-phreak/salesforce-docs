---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9972185a9f0c9dbbadf0391195a07d5a5df35c0273220b641806df2ae0ecc054
title: CdpBasedLoyaltyPromotionOutput Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/ns-loyaltymanagement/cdpbasedloyaltypromotionoutput/apex-class-loyaltymanagement-cdpbasedloyaltypromotionoutput.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-class-loyaltymanagement-cdpbasedloyaltypromotionoutput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 060a2a8a2f0c11a410af190f3f8eccf24577524167a579ac1a74c0bc1228183a
products:
  - Loyalty Management
---

# CdpBasedLoyaltyPromotionOutput Class

Represents the promotion records that the member is eligible for based on the member's Data Cloud market segment.

## Namespace

[LoyaltyManagement](https://developer.salesforce.com/docs/marketing/loyalty-api/apex-namespace-loyaltymanagement.md)

-   **[CdpBasedLoyaltyPromotionOutput Methods](#cdpbasedloyaltypromotionoutput-methods)**  


## CdpBasedLoyaltyPromotionOutput Methods

The following are methods for `CdpBasedLoyaltyPromotionOutput`.

-   **[getErrors()](#geterrors)**  


    If an error occurred, returns a list providing the error code and description.

-   **[getPromotions()](#getpromotions)**  


    Returns a List of sObject data type that contains the promotion records.

-   **[isSuccess()](#issuccess)**  


    Returns a Boolean that is set to true if the Data Cloud based loyalty promotion operation was successful for this object, false otherwise.


### `getErrors()`

If an error occurred, returns a list providing the error code and description.

#### Signature

`public List<LoyaltyManagement.LoyaltyActionError> getErrors()`



#### Return Value

Type: List\<[LoyaltyManagement.LoyaltyActionError](https://developer.salesforce.com/docs/marketing/loyalty-api/loyaltyactionerror/apex-class-loyaltymanagement-loyaltyactionerror.md#loyaltyactionerror-class)>

### `getPromotions()`

Returns a List of sObject data type that contains the promotion records.

#### Signature

`public List<SObject> getPromotions()`



#### Return Value

Type: List\<[SObject](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_sobject.htm)>

### `isSuccess()`

Returns a Boolean that is set to true if the Data Cloud based loyalty promotion operation was successful for this object, false otherwise.

#### Signature

`public Boolean isSuccess()`



#### Return Value

Type: Boolean

