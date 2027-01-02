---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e449129b7826114ff8e991c812839bf83fa1ff4c98439b231270716c53130db2
title: LoyaltyActionError Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/ns-loyaltymanagement/loyaltyactionerror/apex-class-loyaltymanagement-loyaltyactionerror.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-class-loyaltymanagement-loyaltyactionerror.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5565e5ba015f06bc13531cb4a0dd7ff69f97c97e7c4e02e3a9089b564d7b4d01
products:
  - Loyalty Management
---

# LoyaltyActionError Class

A class that contains the errors related to the execution of a Loyalty Management action.

## Namespace

[LoyaltyManagement](https://developer.salesforce.com/docs/marketing/loyalty-api/apex-namespace-loyaltymanagement.md)

## Example


```apex

public void creditPointsTestError(){
   List<LoyaltyManagement.PointsInput> creditPointsList = new List<LoyaltyManagement.PointsInput>();
   creditPointsList.add(new LoyaltyManagement.PointsInputBuilder()
      .setLoyaltyProgramMemberId('0lMRM0000002BD12AM')
      .setProgramName('LP01')
      .setProgramCurrencyName('Miles')
      .setPoints(1200)
      .setJournalId('0lVT10000008CnlMAE')
      .build());
   List<LoyaltyManagement.CreditPointsOutput> creditPointActionResults = LoyaltyManagement.LoyaltyResources.creditPoints(creditPointsList);
   System.debug('Is Succcess:'+ creditPointActionResults.get(0).isSuccess());
   System.debug('Errors:'+ creditPointActionResults.get(0).getErrors());
}
```

-   **[LoyaltyActionError Constructors](#loyaltyactionerror-constructors)**  

-   **[LoyaltyActionError Methods](#loyaltyactionerror-methods)**  


## LoyaltyActionError Constructors

The following are constructors for `LoyaltyActionError`.

-   **[LoyaltyActionError(code, message)](#loyaltyactionerrorcode-message)**  


    Creates an instance of the `LoyaltyManagement.LoyaltyActionError` class.


### `LoyaltyActionError(code, message)`

Creates an instance of the `LoyaltyManagement.LoyaltyActionError` class.

#### Signature

`public LoyaltyActionError(String code, String message)`



#### Parameters

**_code_**

Type: String

The error code.

**_message_**

Type: String

The error message.

## LoyaltyActionError Methods

The following are methods for `LoyaltyActionError`.

-   **[getCode()](#getcode)**  


    Returns a String that contains an error code.

-   **[getMessage()](#getmessage)**  


    Returns a String that contains an error description.


### `getCode()`

Returns a String that contains an error code.

#### Signature

`public String getCode()`



#### Return Value

Type: String

### `getMessage()`

Returns a String that contains an error description.

#### Signature

`public String getMessage()`



#### Return Value

Type: String

