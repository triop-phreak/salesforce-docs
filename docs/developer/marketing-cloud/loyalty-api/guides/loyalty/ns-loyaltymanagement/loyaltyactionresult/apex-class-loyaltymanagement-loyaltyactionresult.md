---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 894c6a0e2bf0d41d6287053456725d00b9ec83f54529bc1e8dfd52e1fc580f9e
title: LoyaltyActionResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/ns-loyaltymanagement/loyaltyactionresult/apex-class-loyaltymanagement-loyaltyactionresult.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-class-loyaltymanagement-loyaltyactionresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f9a1a6aaebda9b6b176208fed62d3c71498f2faa23e14b8aac14eb620db0099
products:
  - Loyalty Management
---

# LoyaltyActionResult Class

A class that contains the result returned by a loyalty action.

## Namespace

[LoyaltyManagement](https://developer.salesforce.com/docs/marketing/loyalty-api/apex-namespace-loyaltymanagement.md)

-   **[LoyaltyActionResult Methods](#loyaltyactionresult-methods)**  


## LoyaltyActionResult Methods

The following are methods for `LoyaltyActionResult`.

-   **[getErrors()](#geterrors)**  


    If an error occurred, returns a `LoyaltyManagement.LoyaltyActionError` object providing the error code and description.

-   **[isSuccess()](#issuccess)**  


    Returns a Boolean that is set to true if the Loyalty Management action operation was successful for this object, false otherwise.


### `getErrors()`

If an error occurred, returns a `LoyaltyManagement.LoyaltyActionError` object providing the error code and description.

#### Signature

`public List<LoyaltyManagement.LoyaltyActionError> getErrors()`



#### Return Value

Type: List\<[LoyaltyManagement.LoyaltyActionError](https://developer.salesforce.com/docs/marketing/loyalty-api/loyaltyactionerror/apex-class-loyaltymanagement-loyaltyactionerror.md#loyaltyactionerror-class)>

### `isSuccess()`

Returns a Boolean that is set to true if the Loyalty Management action operation was successful for this object, false otherwise.

#### Signature

`public Boolean isSuccess()`



#### Return Value

Type: Boolean

