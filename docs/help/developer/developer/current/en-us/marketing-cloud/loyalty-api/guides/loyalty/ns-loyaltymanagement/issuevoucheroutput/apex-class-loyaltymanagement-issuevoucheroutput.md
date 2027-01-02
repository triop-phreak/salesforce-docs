---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e234688b27b887ddee25de0344263707c8e285b158778bfb32059f6e70a2c21b
title: IssueVoucherOutput Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/ns-loyaltymanagement/issuevoucheroutput/apex-class-loyaltymanagement-issuevoucheroutput.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-class-loyaltymanagement-issuevoucheroutput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15fd35c1810cae783be5489306b9c68eadaab0a340c9fe99a036967f3c0730a7
products:
  - Loyalty Management
---

# IssueVoucherOutput Class

Represents the voucher ID issued to a loyalty program member.

## Namespace

[LoyaltyManagement](https://developer.salesforce.com/docs/marketing/loyalty-api/apex-namespace-loyaltymanagement.md)

-   **[IssueVoucherOutput Methods](#issuevoucheroutput-methods)**  


## IssueVoucherOutput Methods

The following are methods for `IssueVoucherOutput`.

-   **[getErrors()](#geterrors)**  


    If an error occurred, returns a list providing the error code and description.

-   **[getVoucherId()](#getvoucherid)**  


    Returns the ID of the voucher that’s generated after the request is successful.

-   **[isSuccess()](#issuccess)**  


    Returns a Boolean that is set to true if the issue voucher operation was successful for this object, false otherwise.


### `getErrors()`

If an error occurred, returns a list providing the error code and description.

#### Signature

`public List<LoyaltyManagement.LoyaltyActionError> getErrors()`



#### Return Value

Type: List\<[LoyaltyManagement.LoyaltyActionError](https://developer.salesforce.com/docs/marketing/loyalty-api/loyaltyactionerror/apex-class-loyaltymanagement-loyaltyactionerror.md#loyaltyactionerror-class)>

### `getVoucherId()`

Returns the ID of the voucher that’s generated after the request is successful.

#### Signature

`public String getVoucherId()`



#### Return Value

Type: String

### `isSuccess()`

Returns a Boolean that is set to true if the issue voucher operation was successful for this object, false otherwise.

#### Signature

`public Boolean isSuccess()`



#### Return Value

Type: Boolean

