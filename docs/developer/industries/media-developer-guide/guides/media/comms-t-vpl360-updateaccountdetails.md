---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63d2b333fc7a631f12f7929bbee1a6526978a2d81369ea7c6a237aa687fb2fa8
title: VPL360_UpdateAccountDetails
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/comms-t-vpl360-updateaccountdetails.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-updateaccountdetails.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f707150864f35320fb484bea15fe4a3a3e027a98b64e5798638e89009e4f51d
products:
  - Media
---

# VPL360_UpdateAccountDetails

This Integration Procedure is used in the self care portal to update account details.

## Sample Input


```nolang
{
    "accountData": {
        "billing": {
            "city": "HSR",
            "country": "India",
            "postalCode": 560068,
            "state": "Kar",
            "street": "47 Main"
        },
        "phone": "1231231234",
        "shipping": {
            "city": "HSR",
            "country": "India",
            "customerName": "test Name",
            "postalCode": 560068,
            "state": "Kar",
            "street": "47 Main"
        }
    },
    "accountId": "0013t00001bcYsC",
    "contactId": "0033t0000377nBk",
    "passwordData": {
        "newPassword": "Sep2020!",
        "oldPassword": "Aug2020!",
        "verifyPassword": "Sep2020!"
    },
    "updateAccountInfo": "false",
    "updatePassword": "false",
    "updateUserInfo": "true",
    "userData": {
        "email": "abd@rcb.com",
        "firstName": "Amir",
        "lastName": "Suhail"
    },
    "userId": "0053t000008UYneAAG"
}	

```

|Parameter|Required/Optional|
|---------|-----------------|
|accountData|Required|
|accountId|Required|
|contactId|Required|
|passwordData|Required|
|updateAccountInfo|Required|
|updatePassword|Required|
|updateUserInfo|Required|
|userData|Required|
|userId|Required|

## Sample Output

The account details are updated.

## Called By

-   Flows:


    -   Self care: Account Update Flow Components

-   Components:


    -   LWC: VplS360SelfCareAccountDetails.js


## Calls

-   Data Mapper: VPL360UpdateUserData

-   Data Mapper: VPL360UpdateAccountData

-   Remote Action: ChangePassword


    -   Class: VPLUserDetails

    -   Method: changePassword


