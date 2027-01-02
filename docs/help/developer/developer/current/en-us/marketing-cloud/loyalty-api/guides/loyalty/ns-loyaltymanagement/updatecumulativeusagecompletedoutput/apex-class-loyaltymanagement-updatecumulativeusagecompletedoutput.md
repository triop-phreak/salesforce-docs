---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: abc451715dc1e10bd4eac415045e0db2b39668b8e0976bec632afc45247a6603
title: UpdateCumulativeUsageCompletedOutput Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/ns-loyaltymanagement/updatecumulativeusagecompletedoutput/apex-class-loyaltymanagement-updatecumulativeusagecompletedoutput.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-class-loyaltymanagement-updatecumulativeusagecompletedoutput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca0fe80a16547eb38cf1b84567fe8872479a568b9788a26cacc765365f378f29
products:
  - Loyalty Management
---

# UpdateCumulativeUsageCompletedOutput Class

Represents the details of the progress made by a loyalty program member towards attaining a Cumulative type promotion.

## Namespace

[LoyaltyManagement](https://developer.salesforce.com/docs/marketing/loyalty-api/apex-namespace-loyaltymanagement.md)

-   **[UpdateCumulativeUsageCompletedOutput Methods](#updatecumulativeusagecompletedoutput-methods)**  


## UpdateCumulativeUsageCompletedOutput Methods

The following are methods for `UpdateCumulativeUsageCompletedOutput`.

-   **[getCumulativeUsageTarget()](#getcumulativeusagetarget)**  


    Returns the target value or quantity which members must achieve to attain the promotion.

-   **[getErrors()](#geterrors)**  


    If an error occurred, returns a list providing the error code and description.

-   **[getUpdatedCumulativeUsageCompleted()](#getupdatedcumulativeusagecompleted)**  


    Returns the updated value or quantity by which the member has progressed towards attaining the promotion.

-   **[isSuccess()](#issuccess)**  


    Returns a Boolean that is set to true if the update cumulative usage completed operation was successful for this object, false otherwise.


### `getCumulativeUsageTarget()`

Returns the target value or quantity which members must achieve to attain the promotion.

#### Signature

`public Integer getCumulativeUsageTarget()`



#### Return Value

Type: Integer

### `getErrors()`

If an error occurred, returns a list providing the error code and description.

#### Signature

`public List<LoyaltyManagement.LoyaltyActionError> getErrors()`



#### Return Value

Type: List\<[LoyaltyManagement.LoyaltyActionError](https://developer.salesforce.com/docs/marketing/loyalty-api/loyaltyactionerror/apex-class-loyaltymanagement-loyaltyactionerror.md#loyaltyactionerror-class)>

### `getUpdatedCumulativeUsageCompleted()`

Returns the updated value or quantity by which the member has progressed towards attaining the promotion.

#### Signature

`public Integer getUpdatedCumulativeUsageCompleted()`



#### Return Value

Type: Integer

### `isSuccess()`

Returns a Boolean that is set to true if the update cumulative usage completed operation was successful for this object, false otherwise.

#### Signature

`public Boolean isSuccess()`



#### Return Value

Type: Boolean

