---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed063b802eea6591272d5650d4181196da818a12c417d99a2c645d40ce119217
title: DebitPointsOutput Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/ns-loyaltymanagement/debitpointsoutput/apex-class-loyaltymanagement-debitpointsoutput.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-class-loyaltymanagement-debitpointsoutput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e91613798a335f99b06d51707b0992860e7e52072420bd17f698f691f62c9bca
products:
  - Loyalty Management
---

# DebitPointsOutput Class

Represents the details of points debited from a loyalty program member’s balance.

## Namespace

[LoyaltyManagement](https://developer.salesforce.com/docs/marketing/loyalty-api/apex-namespace-loyaltymanagement.md)

-   **[DebitPointsOutput Methods](#debitpointsoutput-methods)**  


## DebitPointsOutput Methods

The following are methods for `DebitPointsOutput`.

-   **[getCurrencyName()](#getcurrencyname)**  


    Returns a String that contains the name of the program currency.

-   **[getErrors()](#geterrors)**  


    If an error occurred, returns a list providing the error code and description.

-   **[getJournalId()](#getjournalid)**  


    Returns a String that contains the ID of the transaction journal.

-   **[getLoyaltyProgramMemberId()](#getloyaltyprogrammemberid)**  


    Returns a String that contains the ID of the loyalty program member.

-   **[getPoints()](#getpoints)**  


    Returns a Double that contains the total points available for the loyalty program member.

-   **[getProgramName()](#getprogramname)**  


    Returns a String that contains the name of the loyalty program.

-   **[isSuccess()](#issuccess)**  


    Returns a Boolean that is set to true if the debit points operation was successful for this object, false otherwise.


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

### `getPoints()`

Returns a Double that contains the total points available for the loyalty program member.

#### Signature

`public Double getPoints()`



#### Return Value

Type: Double

### `getProgramName()`

Returns a String that contains the name of the loyalty program.

#### Signature

`public String getProgramName()`



#### Return Value

Type: String

### `isSuccess()`

Returns a Boolean that is set to true if the debit points operation was successful for this object, false otherwise.

#### Signature

`public Boolean isSuccess()`



#### Return Value

Type: Boolean

