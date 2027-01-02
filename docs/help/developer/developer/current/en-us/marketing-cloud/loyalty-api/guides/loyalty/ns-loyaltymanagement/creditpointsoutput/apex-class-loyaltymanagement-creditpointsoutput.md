---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5aba6c9d30480e98ffed6e840a9845b0d16f4d06eb5b953ced81618731bf2a38
title: CreditPointsOutput Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/ns-loyaltymanagement/creditpointsoutput/apex-class-loyaltymanagement-creditpointsoutput.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-class-loyaltymanagement-creditpointsoutput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b97c3e693fd826a72e67ced246132038954924627e248f4d8bfc984fec5bc5f
products:
  - Loyalty Management
---

# CreditPointsOutput Class

Represents the details of points credited to a loyalty program member’s balance.

## Namespace

[LoyaltyManagement](https://developer.salesforce.com/docs/marketing/loyalty-api/apex-namespace-loyaltymanagement.md)

-   **[CreditPointsOutput Methods](#creditpointsoutput-methods)**  


## CreditPointsOutput Methods

The following are methods for `CreditPointsOutput`.

-   **[getCurrencyName()](#getcurrencyname)**  


    Returns a String that contains the name of the program currency.

-   **[getErrors()](#geterrors)**  


    If an error occurred, returns a list providing the error code and description.

-   **[getJournalId()](#getjournalid)**  


    Returns a String that contains the ID of the transaction journal.

-   **[getLoyaltyProgramMemberId()](#getloyaltyprogrammemberid)**  


    Returns a String that contains the ID of the loyalty program member.

-   **[getProgramName()](#getprogramname)**  


    Returns a String that contains the name of the loyalty program.

-   **[isSuccess()](#issuccess)**  


    Returns a Boolean that is set to true if the credit points operation was successful for this object, false otherwise.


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

### `getJournalId()`

Returns a String that contains the ID of the transaction journal.

#### Signature

`public String getJournalId()`



#### Return Value

Type: String

### `getLoyaltyProgramMemberId()`

Returns a String that contains the ID of the loyalty program member.

#### Signature

`public String getLoyaltyProgramMemberId()`



#### Return Value

Type: String

### `getProgramName()`

Returns a String that contains the name of the loyalty program.

#### Signature

`public String getProgramName()`



#### Return Value

Type: String

### `isSuccess()`

Returns a Boolean that is set to true if the credit points operation was successful for this object, false otherwise.

#### Signature

`public Boolean isSuccess()`



#### Return Value

Type: Boolean

