---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 215bfe0e1d0f13d143d981c0f02e348de31384df342928fa1b865056d8967be7
title: ChangeTierOutput Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/ns-loyaltymanagement/changetieroutput/apex-class-loyaltymanagement-changetieroutput.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-class-loyaltymanagement-changetieroutput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f8320554665b37929aaceecd5d2f2b38907e084bb43edabd3479191c3d1decf
products:
  - Loyalty Management
---

# ChangeTierOutput Class

Represents the changed tier details for a loyalty program member.

## Namespace

[LoyaltyManagement](https://developer.salesforce.com/docs/marketing/loyalty-api/apex-namespace-loyaltymanagement.md)

-   **[ChangeTierOutput Methods](#changetieroutput-methods)**  


## ChangeTierOutput Methods

The following are methods for `ChangeTierOutput`.

-   **[getErrors()](#geterrors)**  


    If an error occurred, returns a list providing the error code and description.

-   **[getLoyaltyProgramMemberId()](#getloyaltyprogrammemberid)**  


    Returns a String that contains the loyalty program member ID.

-   **[getMemberTier()](#getmembertier)**  


    Returns a String that contains the tier associated with the loyalty program member.

-   **[getProgramName()](#getprogramname)**  


    Returns a String that contains the loyalty program name.

-   **[getTierGroupName()](#gettiergroupname)**  


    Returns a String that contains the loyalty tier group name.

-   **[isSuccess()](#issuccess)**  


    Returns a Boolean that is set to true if the change tier operation was successful for this object, false otherwise.


### `getErrors()`

If an error occurred, returns a list providing the error code and description.

#### Signature

`public List<LoyaltyManagement.LoyaltyActionError> getErrors()`



#### Return Value

Type: List\<[LoyaltyManagement.LoyaltyActionError](https://developer.salesforce.com/docs/marketing/loyalty-api/loyaltyactionerror/apex-class-loyaltymanagement-loyaltyactionerror.md#loyaltyactionerror-class)>

### `getLoyaltyProgramMemberId()`

Returns a String that contains the loyalty program member ID.

#### Signature

`public String getLoyaltyProgramMemberId()`



#### Return Value

Type: String

### `getMemberTier()`

Returns a String that contains the tier associated with the loyalty program member.

#### Signature

`public String getMemberTier()`



#### Return Value

Type: String

### `getProgramName()`

Returns a String that contains the loyalty program name.

#### Signature

`public String getProgramName()`



#### Return Value

Type: String

### `getTierGroupName()`

Returns a String that contains the loyalty tier group name.

#### Signature

`public String getTierGroupName()`



#### Return Value

Type: String

### `isSuccess()`

Returns a Boolean that is set to true if the change tier operation was successful for this object, false otherwise.

#### Signature

`public Boolean isSuccess()`



#### Return Value

Type: Boolean

